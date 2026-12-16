
import * as service from "./payables.service.js";

export const createPayable = async (req, res) => {
  try {
    const result = await service.createPayable(req.body, req.user._id);
    return res.status(201).json({
      success: true,
      message: "Dette fournisseur créée.",
      data: result,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const getPayables = async (req, res) => {
  try {
    const result = await service.getPayables(req.query);
    return res.status(200).json({ success: true, ...result });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const getPayableById = async (req, res) => {
  try {
    const result = await service.getPayableById(req.params.id);
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    return res.status(404).json({ success: false, message: error.message });
  }
};

export const registerPayment = async (req, res) => {
  try {
    const result = await service.registerPayablePayment(
      req.params.id,
      req.body,
      req.user._id
    );

    return res.status(201).json({
      success: true,
      message: "Règlement fournisseur enregistré.",
      data: result,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};
