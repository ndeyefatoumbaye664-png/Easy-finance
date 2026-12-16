
import { Router } from "express";
import { protect, authorize } from "../../middlewares/auth.middleware.js";
import * as controller from "./payables.controller.js";

const router = Router();

router.use(protect, authorize("admin"));

router.post("/", controller.createPayable);
router.get("/", controller.getPayables);
router.get("/:id", controller.getPayableById);
router.post("/:id/payments", controller.registerPayment);

export default router;
