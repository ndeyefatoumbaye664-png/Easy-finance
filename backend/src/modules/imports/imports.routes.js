
import express from "express";

import { protect, authorize } from "../../middlewares/auth.middleware.js";
import { uploadBankStatement } from "../../middlewares/upload.middleware.js";
import { validateStatementImport } from "./imports.validator.js";
import { uploadStatement } from "./imports.controller.js";

const router = express.Router();

router.use(protect, authorize("admin"));

router.post(
  "/bank-statement",
  uploadBankStatement,
  validateStatementImport,
  uploadStatement
);

export default router;
