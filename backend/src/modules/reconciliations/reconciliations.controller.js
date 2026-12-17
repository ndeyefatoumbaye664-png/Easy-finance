
import { autoReconcileStatement } from "./reconciliations.service.js";
import {
  getBankStatements,
  getBankStatementDetails,
} from "./reconciliations.service.js";
export const reconcileStatement = async (req, res, next) => {
  try {
    const result = await autoReconcileStatement(
      req.params.statementId,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Rapprochement bancaire effectué.",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const listStatements = async (req, res, next) => {
  try {
    const result = await getBankStatements(req.query);

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getStatementDetails = async (req, res, next) => {
  try {
    const result = await getBankStatementDetails(req.params.statementId);

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
