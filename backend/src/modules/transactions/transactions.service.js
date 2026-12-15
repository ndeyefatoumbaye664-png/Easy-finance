
import mongoose from "mongoose";
import Transaction from "../../models/Transaction.js";
import FinancialAccount from "../../models/FinancialAccount.js";

const allowedTypes = ["incoming", "outgoing"];

const validateAmount = (amount) => {
  if (!Number.isSafeInteger(amount) || amount <= 0) {
    throw new Error("Le montant doit être un nombre entier positif.");
  }
};

const getAccountForTransaction = async (data) => {
  if (!mongoose.isValidObjectId(data.account)) {
    throw new Error("Identifiant du compte invalide.");
  }

  const account = await FinancialAccount.findById(data.account);

  if (!account) {
    throw new Error("Compte financier introuvable.");
  }

  if (account.status !== "active") {
    throw new Error("Ce compte n'est pas actif.");
  }

  if (String(account.organization) !== String(data.organization)) {
    throw new Error("Le compte n'appartient pas à cette organisation.");
  }

  for (const field of ["entity", "businessUnit", "project"]) {
    if (data[field] && account[field] &&
        String(data[field]) !== String(account[field])) {
      throw new Error(`Le ${field} ne correspond pas au compte sélectionné.`);
    }
  }

  return account;
};

export const createTransaction = async (data, userId) => {
  validateAmount(data.amount);

  if (!allowedTypes.includes(data.type)) {
    throw new Error("Type de transaction invalide.");
  }

  await getAccountForTransaction(data);

  return Transaction.create({
    organization: data.organization,
    account: data.account,
    entity: data.entity || null,
    businessUnit: data.businessUnit || null,
    project: data.project || null,
    reference: data.reference || undefined,
    type: data.type,
    amount: data.amount,
    category: data.category,
    description: data.description || "",
    transactionDate: data.transactionDate || new Date(),
    paymentMethod: data.paymentMethod || "other",
    status: "draft",
    createdBy: userId,
  });
};

export const getTransactions = async (filters = {}) => {
  const query = {};

  if (filters.organization) query.organization = filters.organization;
  if (filters.account) query.account = filters.account;
  if (filters.type) query.type = filters.type;
  if (filters.status) query.status = filters.status;

  if (filters.startDate || filters.endDate) {
    query.transactionDate = {};
    if (filters.startDate) query.transactionDate.$gte = new Date(filters.startDate);
    if (filters.endDate) query.transactionDate.$lte = new Date(filters.endDate);
  }

  if (filters.search) {
    query.$or = [
      { reference: { $regex: filters.search, $options: "i" } },
      { category: { $regex: filters.search, $options: "i" } },
      { description: { $regex: filters.search, $options: "i" } },
    ];
  }

  const page = Math.max(1, Number(filters.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(filters.limit) || 10));

  const [transactions, total] = await Promise.all([
    Transaction.find(query)
      .populate("account", "name code type")
      .populate("createdBy", "firstName lastName email")
      .populate("validatedBy", "firstName lastName")
      .sort({ transactionDate: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Transaction.countDocuments(query),
  ]);

  return {
    transactions,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getTransactionById = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw new Error("Identifiant de transaction invalide.");
  }

  const transaction = await Transaction.findById(id)
    .populate("account", "name code type currentBalance")
    .populate("createdBy", "firstName lastName email")
    .populate("validatedBy", "firstName lastName")
    .populate("rejectedBy", "firstName lastName");

  if (!transaction) {
    throw new Error("Transaction introuvable.");
  }

  return transaction;
};

export const updateTransaction = async (id, data, userId) => {
  const transaction = await Transaction.findById(id);

  if (!transaction) throw new Error("Transaction introuvable.");
  if (transaction.status !== "draft") {
    throw new Error("Seuls les brouillons peuvent être modifiés.");
  }
  if (String(transaction.createdBy) !== String(userId)) {
    throw new Error("Vous ne pouvez modifier que vos propres brouillons.");
  }

  if (data.amount !== undefined) validateAmount(data.amount);

  const editableFields = [
    "account",
    "entity",
    "businessUnit",
    "project",
    "reference",
    "type",
    "amount",
    "category",
    "description",
    "transactionDate",
    "paymentMethod",
  ];

  const updatedData = {};
  for (const field of editableFields) {
    if (data[field] !== undefined) updatedData[field] = data[field];
  }

  if (updatedData.type && !allowedTypes.includes(updatedData.type)) {
    throw new Error("Type de transaction invalide.");
  }

  await getAccountForTransaction({
    account: updatedData.account || transaction.account,
    organization: transaction.organization,
    entity: updatedData.entity ?? transaction.entity,
    businessUnit: updatedData.businessUnit ?? transaction.businessUnit,
    project: updatedData.project ?? transaction.project,
  });

  Object.assign(transaction, updatedData);
  await transaction.save();

  return transaction;
};

export const deleteTransaction = async (id, userId) => {
  const transaction = await Transaction.findById(id);

  if (!transaction) throw new Error("Transaction introuvable.");
  if (transaction.status !== "draft") {
    throw new Error("Seuls les brouillons peuvent être supprimés.");
  }
  if (String(transaction.createdBy) !== String(userId)) {
    throw new Error("Vous ne pouvez supprimer que vos propres brouillons.");
  }

  await transaction.deleteOne();
  return { message: "Brouillon supprimé avec succès." };
};

export const validateTransaction = async (id, userId) => {
  const transaction = await Transaction.findOneAndUpdate(
    { _id: id, status: { $in: ["draft", "pending"] } },
    { $set: { status: "processing" } },
    { new: true }
  );

  if (!transaction) {
    throw new Error("Transaction introuvable ou déjà traitée.");
  }

  let balanceUpdated = false;

  try {
    const account = await FinancialAccount.findOne({
      _id: transaction.account,
      organization: transaction.organization,
      status: "active",
    });

    if (!account) throw new Error("Compte financier introuvable ou inactif.");

    let balanceUpdate;

    if (transaction.type === "incoming") {
      balanceUpdate = await FinancialAccount.updateOne(
        { _id: account._id, status: "active" },
        { $inc: { currentBalance: transaction.amount } }
      );
    } else {
      balanceUpdate = await FinancialAccount.updateOne(
        {
          _id: account._id,
          status: "active",
          currentBalance: { $gte: transaction.amount },
        },
        { $inc: { currentBalance: -transaction.amount } }
      );
    }

    if (balanceUpdate.modifiedCount !== 1) {
      throw new Error(
        transaction.type === "outgoing"
          ? "Solde insuffisant pour valider cette dépense."
          : "Impossible de mettre à jour le solde du compte."
      );
    }

    balanceUpdated = true;

    transaction.status = "validated";
    transaction.validatedBy = userId;
    transaction.validatedAt = new Date();
    await transaction.save();

    return transaction;
  } catch (error) {
    if (balanceUpdated) {
      const inverse = transaction.type === "incoming"
        ? -transaction.amount
        : transaction.amount;

      await FinancialAccount.updateOne(
        { _id: transaction.account },
        { $inc: { currentBalance: inverse } }
      );
    }

    await Transaction.updateOne(
      { _id: transaction._id, status: "processing" },
      { $set: { status: "draft" } }
    );

    throw error;
  }
};

export const rejectTransaction = async (id, userId, reason) => {
  if (!reason || !reason.trim()) {
    throw new Error("Le motif du rejet est obligatoire.");
  }

  const transaction = await Transaction.findOneAndUpdate(
    { _id: id, status: { $in: ["draft", "pending"] } },
    {
      $set: {
        status: "rejected",
        rejectionReason: reason.trim(),
        rejectedBy: userId,
        rejectedAt: new Date(),
      },
    },
    { new: true }
  );

  if (!transaction) {
    throw new Error("Transaction introuvable ou déjà traitée.");
  }

  return transaction;
};
