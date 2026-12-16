import mongoose from "mongoose";
import * as accountsService from "./accounts.service.js";

const handleError = (res, error) => {
  const status =
    error.code === 11000 ? 409 :
    error.name === "CastError" ? 400 :
    400;

  res.status(status).json({
    success: false,
    message:
      error.code === 11000
        ? "Ce code de compte existe déjà dans cette organisation."
        : error.message,
  });
};

export const createAccount = async (req, res) => {
  try {
    const account = await accountsService.createAccount(
      req.body,
      req.user._id
    );

    res.status(201).json({
      success: true,
      message: "Compte financier créé avec succès.",
      data: account,
    });
  } catch (error) {
    handleError(res, error);
  }
};

export const getAccounts = async (req, res) => {
  try {
    const accounts = await accountsService.getAccounts(req.query);

    res.status(200).json({
      success: true,
      count: accounts.length,
      data: accounts,
    });
  } catch (error) {
    handleError(res, error);
  }
};

export const getAccount = async (req, res) => {
  try {
    const account = await accountsService.getAccountById(req.params.id);

    res.status(200).json({
      success: true,
      data: account,
    });
  } catch (error) {
    handleError(res, error);
  }
};

export const updateAccount = async (req, res) => {
  try {
    const account = await accountsService.updateAccount(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Compte modifié avec succès.",
      data: account,
    });
  } catch (error) {
    handleError(res, error);
  }
};

export const updateAccountStatus = async (req, res) => {
  try {
    const account = await accountsService.updateAccountStatus(
      req.params.id,
      req.body.status
    );

    res.status(200).json({
      success: true,
      message: "Statut du compte modifié avec succès.",
      data: account,
    });
  } catch (error) {
    handleError(res, error);
  }
};

export const getAccountHistory = async (req, res) => {
  try {
    const history = await accountsService.getAccountHistory(req.params.id);

    res.status(200).json({
      success: true,
      data: history,
    });
  } catch (error) {
    handleError(res, error);
  }
};
export const getAccountSummary = async (req, res) => {
  try {
    const summary = await accountsService.getAccountSummary(
      req.query.organization
    );

    res.status(200).json({
      success: true,
      message: "Résumé des comptes récupéré.",
      data: summary,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};