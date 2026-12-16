import mongoose from "mongoose";
import * as structureService from "./structure.service.js";

const handleError = (res, error) => {
  const status =
    error.code === 11000 ? 409 :
    error.name === "CastError" ? 400 :
    400;

  res.status(status).json({
    success: false,
    message:
      error.code === 11000
        ? "Ce code existe déjà dans cette structure."
        : error.message,
  });
};

export const create = (type) => async (req, res) => {
  try {
    const item = await structureService.createStructure(
      type,
      req.body,
      req.user._id
    );

    res.status(201).json({
      success: true,
      message: "Structure créée avec succès.",
      data: item,
    });
  } catch (error) {
    handleError(res, error);
  }
};

export const getAll = (type) => async (req, res) => {
  try {
    const items = await structureService.getStructures(
      type,
      req.query
    );

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    handleError(res, error);
  }
};

export const getOne = (type) => async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Identifiant invalide.",
      });
    }

    const item = await structureService.getStructureById(
      type,
      req.params.id
    );

    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    handleError(res, error);
  }
};

export const update = (type) => async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Identifiant invalide.",
      });
    }

    const item = await structureService.updateStructure(
      type,
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Modification effectuée avec succès.",
      data: item,
    });
  } catch (error) {
    handleError(res, error);
  }
};