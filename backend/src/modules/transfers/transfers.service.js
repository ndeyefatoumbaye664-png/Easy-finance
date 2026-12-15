
import mongoose from "mongoose";
import Transfer from "../../models/Transfer.js";
import FinancialAccount from "../../models/FinancialAccount.js";

const validateAmounts = (amount, fees = 0) => {
  if (!Number.isSafeInteger(amount) || amount <= 0) {
    throw new Error("Le montant doit être un entier positif.");
  }

  if (!Number.isSafeInteger(fees) || fees < 0) {
    throw new Error("Les frais doivent être un entier positif ou égal à zéro.");
  }

  if (!Number.isSafeInteger(amount + fees)) {
    throw new Error("Le montant total dépasse la limite autorisée.");
  }
};

const getAccounts = async (data) => {
  if (
    !mongoose.isValidObjectId(data.sourceAccount) ||
    !mongoose.isValidObjectId(data.destinationAccount)
  ) {
    throw new Error("Les identifiants des comptes sont invalides.");
  }

  if (String(data.sourceAccount) === String(data.destinationAccount)) {
    throw new Error("Les comptes source et destinataire doivent être différents.");
  }

  const [source, destination] = await Promise.all([
    FinancialAccount.findById(data.sourceAccount),
    FinancialAccount.findById(data.destinationAccount),
  ]);

  if (!source || !destination) {
    throw new Error("Compte source ou destinataire introuvable.");
  }

  if (source.status !== "active" || destination.status !== "active") {
    throw new Error("Les deux comptes doivent être actifs.");
  }

  if (
    String(source.organization) !== String(data.organization) ||
    String(destination.organization) !== String(data.organization)
  ) {
    throw new Error("Les deux comptes doivent appartenir à la même organisation.");
  }

  if (source.currency !== destination.currency) {
    throw new Error("Les deux comptes doivent utiliser la même devise.");
  }

  return { source, destination };
};

export const createTransfer = async (data, userId) => {
  validateAmounts(data.amount, data.fees ?? 0);
  await getAccounts(data);

  return Transfer.create({
    organization: data.organization,
    sourceAccount: data.sourceAccount,
    destinationAccount: data.destinationAccount,
    reference: data.reference || undefined,
    amount: data.amount,
    fees: data.fees ?? 0,
    description: data.description || "",
    transferDate: data.transferDate || new Date(),
    status: "draft",
    createdBy: userId,
  });
};

export const getTransfers = async (filters = {}) => {
  const query = {};

  if (filters.organization) query.organization = filters.organization;
  if (filters.sourceAccount) query.sourceAccount = filters.sourceAccount;
  if (filters.destinationAccount) {
    query.destinationAccount = filters.destinationAccount;
  }
  if (filters.status) query.status = filters.status;

  if (filters.startDate || filters.endDate) {
    query.transferDate = {};
    if (filters.startDate) query.transferDate.$gte = new Date(filters.startDate);
    if (filters.endDate) query.transferDate.$lte = new Date(filters.endDate);
  }

  if (filters.search) {
    query.$or = [
      { reference: { $regex: filters.search, $options: "i" } },
      { description: { $regex: filters.search, $options: "i" } },
    ];
  }

  const page = Math.max(1, Number(filters.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(filters.limit) || 10));

  const [transfers, total] = await Promise.all([
    Transfer.find(query)
      .populate("sourceAccount", "name code type currentBalance")
      .populate("destinationAccount", "name code type currentBalance")
      .populate("createdBy", "firstName lastName email")
      .populate("validatedBy", "firstName lastName")
      .sort({ transferDate: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Transfer.countDocuments(query),
  ]);

  return {
    transfers,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getTransferById = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw new Error("Identifiant de transfert invalide.");
  }

  const transfer = await Transfer.findById(id)
    .populate("sourceAccount", "name code type currentBalance")
    .populate("destinationAccount", "name code type currentBalance")
    .populate("createdBy", "firstName lastName email")
    .populate("validatedBy", "firstName lastName")
    .populate("rejectedBy", "firstName lastName");

  if (!transfer) throw new Error("Transfert introuvable.");

  return transfer;
};

export const updateTransfer = async (id, data, userId) => {
  const transfer = await Transfer.findById(id);

  if (!transfer) throw new Error("Transfert introuvable.");
  if (transfer.status !== "draft") {
    throw new Error("Seuls les brouillons peuvent être modifiés.");
  }
  if (String(transfer.createdBy) !== String(userId)) {
    throw new Error("Vous ne pouvez modifier que vos propres brouillons.");
  }

  const updatedData = {};
  const editableFields = [
    "sourceAccount",
    "destinationAccount",
    "amount",
    "fees",
    "reference",
    "description",
    "transferDate",
  ];

  for (const field of editableFields) {
    if (data[field] !== undefined) updatedData[field] = data[field];
  }

  const amount = updatedData.amount ?? transfer.amount;
  const fees = updatedData.fees ?? transfer.fees;

  validateAmounts(amount, fees);

  await getAccounts({
    organization: transfer.organization,
    sourceAccount: updatedData.sourceAccount || transfer.sourceAccount,
    destinationAccount:
      updatedData.destinationAccount || transfer.destinationAccount,
  });

  Object.assign(transfer, updatedData);
  await transfer.save();

  return transfer;
};

export const deleteTransfer = async (id, userId) => {
  const transfer = await Transfer.findById(id);

  if (!transfer) throw new Error("Transfert introuvable.");
  if (transfer.status !== "draft") {
    throw new Error("Seuls les brouillons peuvent être supprimés.");
  }
  if (String(transfer.createdBy) !== String(userId)) {
    throw new Error("Vous ne pouvez supprimer que vos propres brouillons.");
  }

  await transfer.deleteOne();

  return { message: "Brouillon de transfert supprimé." };
};

export const validateTransfer = async (id, userId) => {
  if (!mongoose.isValidObjectId(id)) {
    throw new Error("Identifiant de transfert invalide.");
  }

  const transfer = await Transfer.findOneAndUpdate(
    { _id: id, status: "draft" },
    { $set: { status: "processing" } },
    { new: true }
  );

  if (!transfer) {
    throw new Error("Transfert introuvable ou déjà traité.");
  }

  const totalDebit = transfer.amount + transfer.fees;
  let sourceDebited = false;
  let destinationCredited = false;

  try {
    const { source, destination } = await getAccounts({
      organization: transfer.organization,
      sourceAccount: transfer.sourceAccount,
      destinationAccount: transfer.destinationAccount,
    });

    const debitResult = await FinancialAccount.updateOne(
      {
        _id: source._id,
        status: "active",
        currentBalance: { $gte: totalDebit },
      },
      { $inc: { currentBalance: -totalDebit } }
    );

    if (debitResult.modifiedCount !== 1) {
      throw new Error("Solde insuffisant sur le compte source.");
    }

    sourceDebited = true;

    const creditResult = await FinancialAccount.updateOne(
      { _id: destination._id, status: "active" },
      { $inc: { currentBalance: transfer.amount } }
    );

    if (creditResult.modifiedCount !== 1) {
      throw new Error("Impossible de créditer le compte destinataire.");
    }

    destinationCredited = true;

    transfer.status = "validated";
    transfer.validatedBy = userId;
    transfer.validatedAt = new Date();
    await transfer.save();

    return transfer;
  } catch (error) {
    // Compensation en cas d'échec détecté pendant l'opération.
    if (destinationCredited) {
      await FinancialAccount.updateOne(
        { _id: transfer.destinationAccount },
        { $inc: { currentBalance: -transfer.amount } }
      );
    }

    if (sourceDebited) {
      await FinancialAccount.updateOne(
        { _id: transfer.sourceAccount },
        { $inc: { currentBalance: totalDebit } }
      );
    }

    await Transfer.updateOne(
      { _id: transfer._id, status: "processing" },
      { $set: { status: "draft" } }
    );

    throw error;
  }
};

export const rejectTransfer = async (id, userId, reason) => {
  if (!reason || !reason.trim()) {
    throw new Error("Le motif du rejet est obligatoire.");
  }

  const transfer = await Transfer.findOneAndUpdate(
    { _id: id, status: "draft" },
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

  if (!transfer) {
    throw new Error("Transfert introuvable ou déjà traité.");
  }

  return transfer;
};
