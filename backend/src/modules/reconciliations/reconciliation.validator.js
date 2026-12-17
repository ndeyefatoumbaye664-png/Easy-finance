
import mongoose from "mongoose";

export const validateStatementId = (req, res, next) => {
  const { statementId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(statementId)) {
    return res.status(400).json({
      success: false,
      message: "Identifiant du relevé invalide.",
    });
  }

  next();
};
