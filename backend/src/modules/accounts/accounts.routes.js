import { Router } from "express";

import * as accountsController from "./accounts.controller.js";

import { protect } from "../../middlewares/auth.middleware.js";
import { requirePermission } from "../../middlewares/permission.middleware.js";

import {
  validateCreateAccount,
  validateAccountId,
  validateUpdateAccount,
  validateAccountStatus,
} from "./accounts.validator.js";

const router = Router();

router.use(protect);

// Créer un compte
router.post(
  "/",
  requirePermission("accounts:create"),
  validateCreateAccount,
  accountsController.createAccount
);

// Lister les comptes
router.get(
  "/",
  requirePermission("accounts:read"),
  accountsController.getAccounts
);
router.get(
  "/summary",
  requirePermission("accounts:read"),
  accountsController.getAccountSummary
);

// Consulter l'historique d'un compte
router.get(
  "/:id/history",
  validateAccountId,
  requirePermission("accounts:read"),
  accountsController.getAccountHistory
);

// Consulter un compte
router.get(
  "/:id",
  validateAccountId,
  requirePermission("accounts:read"),
  accountsController.getAccount
);

// Modifier un compte
router.patch(
  "/:id",
  validateAccountId,
  validateUpdateAccount,
  requirePermission("accounts:update"),
  accountsController.updateAccount
);

// Modifier le statut
router.patch(
  "/:id/status",
  validateAccountId,
  validateAccountStatus,
  requirePermission("accounts:update"),
  accountsController.updateAccountStatus
);

export default router;