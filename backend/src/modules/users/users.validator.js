import mongoose from "mongoose";

export const validateUserId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: "Identifiant utilisateur invalide.",
    });
  }

  next();
};

export const validateUpdateUser = (req, res, next) => {
  const allowedFields = ["firstName", "lastName", "email"];
  const fields = Object.keys(req.body);

  if (
    fields.length === 0 ||
    fields.some((field) => !allowedFields.includes(field))
  ) {
    return res.status(400).json({
      success: false,
      message: "Champs de modification invalides.",
    });
  }

  const { firstName, lastName, email } = req.body;

  if (
    firstName !== undefined &&
    (typeof firstName !== "string" || !firstName.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: "Prénom invalide.",
    });
  }

  if (
    lastName !== undefined &&
    (typeof lastName !== "string" || !lastName.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: "Nom invalide.",
    });
  }

  if (
    email !== undefined &&
    (typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
  ) {
    return res.status(400).json({
      success: false,
      message: "Adresse e-mail invalide.",
    });
  }

  next();
};

export const validateRole = (req, res, next) => {
  const roles = ["admin", "manager", "accountant", "user"];

  if (!roles.includes(req.body.role)) {
    return res.status(400).json({
      success: false,
      message: "Rôle invalide.",
    });
  }

  next();
};

export const validateStatus = (req, res, next) => {
  if (!["active", "inactive"].includes(req.body.status)) {
    return res.status(400).json({
      success: false,
      message: "Statut invalide.",
    });
  }

  next();
};