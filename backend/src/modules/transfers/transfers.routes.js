
import { Router } from "express";
import { protect, authorize } from "../../middlewares/auth.middleware.js";
import * as transferController from "./transfers.controller.js";
import {
  validateCreateTransfer,
  validateUpdateTransfer,
  validateRejectTransfer,
} from "./transfers.validator.js";

const router = Router();

// Accès administrateur temporaire.
// L'accès des autres rôles sera ouvert après la sécurisation
// des données par organisation.
router.use(protect, authorize("admin"));

router.post(
  "/",
  validateCreateTransfer,
  transferController.createTransfer
);

router.get("/", transferController.getTransfers);

router.get("/:id", transferController.getTransferById);

router.patch(
  "/:id",
  validateUpdateTransfer,
  transferController.updateTransfer
);

router.delete("/:id", transferController.deleteTransfer);

router.patch("/:id/validate", transferController.validateTransfer);

router.patch(
  "/:id/reject",
  validateRejectTransfer,
  transferController.rejectTransfer
);

export default router;
