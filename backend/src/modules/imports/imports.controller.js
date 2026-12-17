
import { importBankStatement } from "./imports.service.js";

export const uploadStatement = async (req, res, next) => {
  try {
    const { accountId, periodStart, periodEnd } = req.body;

    const result = await importBankStatement({
      file: req.file,
      accountId,
      periodStart,
      periodEnd,
      userId: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Relevé bancaire importé avec succès.",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
