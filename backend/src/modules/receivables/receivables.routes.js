
import { Router } from "express";
import { protect, authorize } from "../../middlewares/auth.middleware.js";
import * as controller from "./receivables.controller.js";

const router = Router();

router.use(protect, authorize("admin"));

router.post("/", controller.createReceivable);
router.get("/", controller.getReceivables);
router.get("/:id", controller.getReceivableById);
router.post("/:id/payments", controller.registerPayment);

export default router;
