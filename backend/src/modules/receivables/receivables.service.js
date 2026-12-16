
import mongoose from "mongoose";
import FinancialObligation from "../../models/FinancialObligation.js";
import ObligationPayment from "../../models/ObligationPayment.js";
import FinancialAccount from "../../models/FinancialAccount.js";

const updateStatus = (obligation) => {
  if (obligation.remainingAmount === 0) {
    obligation.status = "paid";
  } else if (obligation.paidAmount > 0) {
    obligation.status = "partially_paid";
  } else if (new Date(obligation.dueDate) < new Date()) {
    obligation.status = "overdue";
  } else {
    obligation.status = "pending";
  }
};

export const createReceivable = async (data, userId) => {
  if (!Number.isSafeInteger(data.totalAmount) || data.totalAmount <= 0) {
    throw new Error("Le montant de la créance doit être positif.");
  }

  if (!data.contactName?.trim()) {
    throw new Error("Le nom du client est obligatoire.");
  }

  if (!data.dueDate || Number.isNaN(Date.parse(data.dueDate))) {
    throw new Error("La date d'échéance est invalide.");
  }

  return FinancialObligation.create({
    ...data,
    type: "receivable",
    paidAmount: 0,
    remainingAmount: data.totalAmount,
    status: new Date(data.dueDate) < new Date() ? "overdue" : "pending",
    createdBy: userId,
  });
};

export const getReceivables = async (filters = {}) => {
  const query = { type: "receivable" };

  if (filters.organization) query.organization = filters.organization;
  if (filters.status) query.status = filters.status;

  if (filters.search) {
    query.$or = [
      { contactName: { $regex: filters.search, $options: "i" } },
      { reference: { $regex: filters.search, $options: "i" } },
      { description: { $regex: filters.search, $options: "i" } },
    ];
  }

  const page = Math.max(1, Number(filters.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(filters.limit) || 10));

  const [receivables, total] = await Promise.all([
    FinancialObligation.find(query)
      .populate("account", "name code")
      .populate("createdBy", "firstName lastName")
      .sort({ dueDate: 1 })
      .skip((page - 1) * limit)
      .limit(limit),
    FinancialObligation.countDocuments(query),
  ]);

  return {
    receivables,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getReceivableById = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw new Error("Identifiant de créance invalide.");
  }

  const receivable = await FinancialObligation.findOne({
    _id: id,
    type: "receivable",
  }).populate("account", "name code currentBalance");

  if (!receivable) throw new Error("Créance introuvable.");

  const payments = await ObligationPayment.find({ obligation: id })
    .populate("account", "name code")
    .sort({ paymentDate: -1 });

  return { receivable, payments };
};

export const registerReceivablePayment = async (id, data, userId) => {
  if (!Number.isSafeInteger(data.amount) || data.amount <= 0) {
    throw new Error("Le montant du paiement doit être positif.");
  }

  if (!mongoose.isValidObjectId(data.account)) {
    throw new Error("Compte financier invalide.");
  }

  const obligation = await FinancialObligation.findOne({
    _id: id,
    type: "receivable",
  });

  if (!obligation) throw new Error("Créance introuvable.");
  if (data.amount > obligation.remainingAmount) {
    throw new Error("Le paiement dépasse le montant restant.");
  }

  const account = await FinancialAccount.findOne({
    _id: data.account,
    organization: obligation.organization,
    status: "active",
  });

  if (!account) throw new Error("Compte financier introuvable ou inactif.");

  const credit = await FinancialAccount.updateOne(
    { _id: account._id, status: "active" },
    { $inc: { currentBalance: data.amount } }
  );

  if (credit.modifiedCount !== 1) {
    throw new Error("Impossible de créditer le compte.");
  }

  try {
    const payment = await ObligationPayment.create({
      obligation: obligation._id,
      account: account._id,
      amount: data.amount,
      paymentDate: data.paymentDate || new Date(),
      paymentMethod: data.paymentMethod || "other",
      reference: data.reference || "",
      description: data.description || "",
      createdBy: userId,
    });

    const updated = await FinancialObligation.findOneAndUpdate(
      {
        _id: obligation._id,
        remainingAmount: { $gte: data.amount },
      },
      {
        $inc: {
          paidAmount: data.amount,
          remainingAmount: -data.amount,
        },
      },
      { new: true }
    );

    if (!updated) {
      await payment.deleteOne();
      throw new Error("Le solde restant de cette créance a changé.");
    }

    updateStatus(updated);
    await updated.save();

    return { payment, obligation: updated };
  } catch (error) {
    await FinancialAccount.updateOne(
      { _id: account._id },
      { $inc: { currentBalance: -data.amount } }
    );
    throw error;
  }
};
