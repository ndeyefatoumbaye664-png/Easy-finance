
import express from "express";

import { protect, authorize } from "../../middlewares/auth.middleware.js";

import {
  reconcileStatement,
  listStatements,
  getStatementDetails,
} from "./reconciliations.controller.js";

import { validateStatementId } from "./reconciliation.validator.js";

const router = express.Router();

router.use(protect, authorize("admin"));

// Consulter tous les relevés
router.get("/", listStatements);

// Consulter le détail d'un relevé
router.get("/:statementId", validateStatementId, getStatementDetails);

// Lancer le rapprochement automatique
router.post(
  "/:statementId/auto",
  validateStatementId,
  reconcileStatement
);

export default router;
