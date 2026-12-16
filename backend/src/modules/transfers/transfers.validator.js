
import mongoose from "mongoose";

const isValidId = (value) => mongoose.isValidObjectId(value);

export const validateCreateTransfer = (req, res, next) => {
  const {
    organization,
    sourceAccount,
    destinationAccount,
    amount,
    fees,
    transferDate,
  } = req.body;

  if (!organization || !isValidId(organization)) {
    return res.status(400).json({
      success: false,
      message: "Une organisation valide est obligatoire.",
    });
  }

  if (!sourceAccount || !isValidId(sourceAccount)) {
    return res.status(400).json({
      success: false,
      message: "Le compte source est invalide.",
    });
  }

  if (!destinationAccount || !isValidId(destinationAccount)) {
    return res.status(400).json({
      success: false,
      message: "Le compte destinataire est invalide.",
    });
  }

  if (sourceAccount === destinationAccount) {
    return res.status(400).json({
      success: false,
      message: "Les comptes doivent être différents.",
    });
  }

  if (!Number.isSafeInteger(amount) || amount <= 0) {
    return res.status(400).json({
      success: false,
      message: "Le montant doit être un entier positif.",
    });
  }

  if (
    fees !== undefined &&
    (!Number.isSafeInteger(fees) || fees < 0 || !Number.isSafeInteger(amount + fees))
  ) {
    return res.status(400).json({
      success: false,
      message: "Les frais sont invalides.",
    });
  }

  if (transferDate && Number.isNaN(Date.parse(transferDate))) {
    return res.status(400).json({
      success: false,
      message: "La date du transfert est invalide.",
    });
  }

  next();
};

export const validateUpdateTransfer = (req, res, next) => {
  const {
    sourceAccount,
    destinationAccount,
    amount,
    fees,
    transferDate,
  } = req.body;

  if (sourceAccount !== undefined && !isValidId(sourceAccount)) {
    return res.status(400).json({
      success: false,
      message: "Le compte source est invalide.",
    });
  }

  if (destinationAccount !== undefined && !isValidId(destinationAccount)) {
    return res.status(400).json({
      success: false,
      message: "Le compte destinataire est invalide.",
    });
  }

  if (amount !== undefined && (!Number.isSafeInteger(amount) || amount <= 0)) {
    return res.status(400).json({
      success: false,
      message: "Le montant doit être un entier positif.",
    });
  }

  if (fees !== undefined && (!Number.isSafeInteger(fees) || fees < 0)) {
    return res.status(400).json({
      success: false,
      message: "Les frais doivent être un entier positif ou nul.",
    });
  }

  if (transferDate && Number.isNaN(Date.parse(transferDate))) {
    return res.status(400).json({
      success: false,
      message: "La date du transfert est invalide.",
    });
  }

  next();
};

export const validateRejectTransfer = (req, res, next) => {
  if (!req.body.reason || !req.body.reason.trim()) {
    return res.status(400).json({
      success: false,
      message: "Le motif du rejet est obligatoire.",
    });
  }

  next();
};
