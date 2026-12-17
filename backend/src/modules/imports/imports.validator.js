
import mongoose from "mongoose";

export const validateStatementImport = (req, res, next) => {
  const { accountId, periodStart, periodEnd } = req.body;

  if (!accountId) {
    return res.status(400).json({
      success: false,
      message: "L'identifiant du compte est obligatoire.",
    });
  }

  if (!mongoose.Types.ObjectId.isValid(accountId)) {
    return res.status(400).json({
      success: false,
      message: "Identifiant du compte invalide.",
    });
  }

  if (periodStart && Number.isNaN(Date.parse(periodStart))) {
    return res.status(400).json({
      success: false,
      message: "Date de début invalide.",
    });
  }

  if (periodEnd && Number.isNaN(Date.parse(periodEnd))) {
    return res.status(400).json({
      success: false,
      message: "Date de fin invalide.",
    });
  }

  if (
    periodStart &&
    periodEnd &&
    new Date(periodStart) > new Date(periodEnd)
  ) {
    return res.status(400).json({
      success: false,
      message: "La date de début doit précéder la date de fin.",
    });
  }

  next();
};
