import mongoose from "mongoose";

const isValidObjectId = (id) =>
  mongoose.Types.ObjectId.isValid(id);

export const validateCreateAccount = (req, res, next) => {
  const {
    organization,
    entity,
    businessUnit,
    project,
    name,
    code,
    type,
    openingBalance,
  } = req.body;

  if (!organization || !isValidObjectId(organization)) {
    return res.status(400).json({
      success: false,
      message: "Une organisation valide est obligatoire.",
    });
  }

  for (const [field, value] of Object.entries({
    entity,
    businessUnit,
    project,
  })) {
    if (value && !isValidObjectId(value)) {
      return res.status(400).json({
        success: false,
        message: `Identifiant ${field} invalide.`,
      });
    }
  }

  if (!name?.trim() || !code?.trim()) {
    return res.status(400).json({
      success: false,
      message: "Le nom et le code du compte sont obligatoires.",
    });
  }

  if (!["bank", "mobile_money", "cash"].includes(type)) {
    return res.status(400).json({
      success: false,
      message: "Type de compte invalide.",
    });
  }

  if (
    !Number.isSafeInteger(openingBalance) ||
    openingBalance < 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Le solde initial doit être un montant entier positif ou nul en FCFA.",
    });
  }

  next();
};

export const validateAccountId = (req, res, next) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: "Identifiant du compte invalide.",
    });
  }

  next();
};

export const validateUpdateAccount = (req, res, next) => {
  const allowedFields = [
    "name",
    "code",
    "type",
    "provider",
    "accountNumber",
    "currency",
    "description",
  ];

  const fields = Object.keys(req.body);

  if (
    fields.length === 0 ||
    fields.some((field) => !allowedFields.includes(field))
  ) {
    return res.status(400).json({
      success: false,
      message: "Les champs de modification sont invalides.",
    });
  }

  if (
    req.body.name !== undefined &&
    (typeof req.body.name !== "string" || !req.body.name.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: "Nom du compte invalide.",
    });
  }

  if (
    req.body.type !== undefined &&
    !["bank", "mobile_money", "cash"].includes(req.body.type)
  ) {
    return res.status(400).json({
      success: false,
      message: "Type de compte invalide.",
    });
  }

  next();
};

export const validateAccountStatus = (req, res, next) => {
  if (!["active", "inactive", "blocked"].includes(req.body.status)) {
    return res.status(400).json({
      success: false,
      message: "Statut de compte invalide.",
    });
  }

  next();
};