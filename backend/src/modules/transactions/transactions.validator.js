
import mongoose from "mongoose";

const isValidId = (value) => mongoose.isValidObjectId(value);

export const validateCreateTransaction = (req, res, next) => {
  const {
    organization,
    account,
    type,
    amount,
    category,
    transactionDate,
    paymentMethod,
  } = req.body;

  if (!organization || !isValidId(organization)) {
    return res.status(400).json({
      success: false,
      message: "Une organisation valide est obligatoire.",
    });
  }

  if (!account || !isValidId(account)) {
    return res.status(400).json({
      success: false,
      message: "Un compte financier valide est obligatoire.",
    });
  }

  if (!["incoming", "outgoing"].includes(type)) {
    return res.status(400).json({
      success: false,
      message: "Le type doit être incoming ou outgoing.",
    });
  }

  if (!Number.isSafeInteger(amount) || amount <= 0) {
    return res.status(400).json({
      success: false,
      message: "Le montant doit être un entier positif.",
    });
  }

  if (!category || !category.trim()) {
    return res.status(400).json({
      success: false,
      message: "La catégorie est obligatoire.",
    });
  }

  if (transactionDate && Number.isNaN(Date.parse(transactionDate))) {
    return res.status(400).json({
      success: false,
      message: "La date de transaction est invalide.",
    });
  }

  if (
    paymentMethod &&
    !["cash", "bank_transfer", "mobile_money", "card", "other"].includes(paymentMethod)
  ) {
    return res.status(400).json({
      success: false,
      message: "Le moyen de paiement est invalide.",
    });
  }

  next();
};

export const validateUpdateTransaction = (req, res, next) => {
  const { amount, type, account, transactionDate } = req.body;

  if (amount !== undefined && (!Number.isSafeInteger(amount) || amount <= 0)) {
    return res.status(400).json({
      success: false,
      message: "Le montant doit être un entier positif.",
    });
  }

  if (type !== undefined && !["incoming", "outgoing"].includes(type)) {
    return res.status(400).json({
      success: false,
      message: "Type de transaction invalide.",
    });
  }

  if (account !== undefined && !isValidId(account)) {
    return res.status(400).json({
      success: false,
      message: "Identifiant du compte invalide.",
    });
  }

  if (transactionDate && Number.isNaN(Date.parse(transactionDate))) {
    return res.status(400).json({
      success: false,
      message: "Date de transaction invalide.",
    });
  }

  next();
};

export const validateRejection = (req, res, next) => {
  if (!req.body.reason || !req.body.reason.trim()) {
    return res.status(400).json({
      success: false,
      message: "Le motif du rejet est obligatoire.",
    });
  }

  next();
};
