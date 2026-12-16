
import * as service from "./receivables.service.js";

export const createReceivable = async (req, res) => {
  try {
    const result = await service.createReceivable(req.body, req.user._id);
    return res.status(201).json({
      success: true,
      message: "Créance client créée.",
      data: result,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const getReceivables = async (req, res) => {
  try {
    const result = await service.getReceivables(req.query);
    return res.status(200).json({ success: true, ...result });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const getReceivableById = async (req, res) => {
  try {
    const result = await service.getReceivableById(req.params.id);
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    return res.status(404).json({ success: false, message: error.message });
  }
};

export const registerPayment = async (req, res) => {
  try {
    const result = await service.registerReceivablePayment(
      req.params.id,
      req.body,
      req.user._id
    );

    return res.status(201).json({
      success: true,
      message: "Paiement client enregistré.",
      data: result,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};
