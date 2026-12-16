
import * as transferService from "./transfers.service.js";

const handleError = (res, error) => {
  const message = error.message || "Une erreur est survenue.";
  const status = message.includes("introuvable") ? 404 : 400;

  return res.status(status).json({
    success: false,
    message,
  });
};

export const createTransfer = async (req, res) => {
  try {
    const transfer = await transferService.createTransfer(
      req.body,
      req.user._id
    );

    return res.status(201).json({
      success: true,
      message: "Transfert créé en brouillon.",
      data: transfer,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

export const getTransfers = async (req, res) => {
  try {
    const result = await transferService.getTransfers(req.query);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

export const getTransferById = async (req, res) => {
  try {
    const transfer = await transferService.getTransferById(req.params.id);

    return res.status(200).json({
      success: true,
      data: transfer,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

export const updateTransfer = async (req, res) => {
  try {
    const transfer = await transferService.updateTransfer(
      req.params.id,
      req.body,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Transfert modifié avec succès.",
      data: transfer,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

export const deleteTransfer = async (req, res) => {
  try {
    const result = await transferService.deleteTransfer(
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

export const validateTransfer = async (req, res) => {
  try {
    const transfer = await transferService.validateTransfer(
      req.params.id,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Transfert validé. Les deux soldes ont été mis à jour.",
      data: transfer,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

export const rejectTransfer = async (req, res) => {
  try {
    const transfer = await transferService.rejectTransfer(
      req.params.id,
      req.user._id,
      req.body.reason
    );

    return res.status(200).json({
      success: true,
      message: "Transfert rejeté.",
      data: transfer,
    });
  } catch (error) {
    return handleError(res, error);
  }
};
