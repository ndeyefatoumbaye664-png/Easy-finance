
import * as transactionService from "./transactions.service.js";

const handleError = (res, error) => {
  const message = error.message || "Une erreur est survenue.";
  const status = message.includes("introuvable") ? 404 : 400;

  return res.status(status).json({
    success: false,
    message,
  });
};

export const createTransaction = async (req, res) => {
  try {
    const transaction = await transactionService.createTransaction(
      req.body,
      req.user._id
    );

    return res.status(201).json({
      success: true,
      message: "Transaction créée en brouillon.",
      data: transaction,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

export const getTransactions = async (req, res) => {
  try {
    const result = await transactionService.getTransactions(req.query);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

export const getTransactionById = async (req, res) => {
  try {
    const transaction = await transactionService.getTransactionById(req.params.id);

    return res.status(200).json({
      success: true,
      data: transaction,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

export const updateTransaction = async (req, res) => {
  try {
    const transaction = await transactionService.updateTransaction(
      req.params.id,
      req.body,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Transaction modifiée avec succès.",
      data: transaction,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

export const deleteTransaction = async (req, res) => {
  try {
    const result = await transactionService.deleteTransaction(
      req.params.id,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

export const validateTransaction = async (req, res) => {
  try {
    const transaction = await transactionService.validateTransaction(
      req.params.id,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Transaction validée. Le solde du compte a été mis à jour.",
      data: transaction,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

export const rejectTransaction = async (req, res) => {
  try {
    const transaction = await transactionService.rejectTransaction(
      req.params.id,
      req.user._id,
      req.body.reason
    );

    return res.status(200).json({
      success: true,
      message: "Transaction rejetée.",
      data: transaction,
    });
  } catch (error) {
    return handleError(res, error);
  }
};
