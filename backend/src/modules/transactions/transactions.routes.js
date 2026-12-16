
import { Router } from "express";
import { protect, authorize } from "../../middlewares/auth.middleware.js";
import * as transactionController from "./transactions.controller.js";
import {
  validateCreateTransaction,
  validateUpdateTransaction,
  validateRejection,
} from "./transactions.validator.js";

const router = Router();

// Protection temporaire : accès administrateur uniquement.
// On ouvrira les accès manager/comptable après la mise en place
// des autorisations par organisation.
router.use(protect, authorize("admin"));

router.post(
  "/",
  validateCreateTransaction,
  transactionController.createTransaction
);

router.get("/", transactionController.getTransactions);

router.get("/:id", transactionController.getTransactionById);

router.patch(
  "/:id",
  validateUpdateTransaction,
  transactionController.updateTransaction
);

router.delete("/:id", transactionController.deleteTransaction);

router.patch("/:id/validate", transactionController.validateTransaction);

router.patch(
  "/:id/reject",
  validateRejection,
  transactionController.rejectTransaction
);

export default router;
