import "dotenv/config";
import importsRoutes from "./modules/imports/imports.routes.js";
import express from "express";
import cors from "cors";
import reconciliationRoutes from "./modules/reconciliations/reconciliations.routes.js";
import transactionsRoutes from "./modules/transactions/transactions.routes.js";
import cookieParser from "cookie-parser";
import usersRoutes from "./modules/users/users.routes.js";
import authRoutes from "./modules/auth/auth.routes.js";
import transfersRoutes from "./modules/transfers/transfers.routes.js";
import receivablesRoutes from "./modules/receivables/receivables.routes.js";
import payablesRoutes from "./modules/payables/payables.routes.js";
import structureRoutes from "./modules/organizations/structure.routes.js";
import accountsRoutes from "./modules/accounts/accounts.routes.js";
const app = express();
const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";

app.use(
  cors({
    origin: clientUrl,
    credentials: true,
  })
);
app.use("/api/v1/users", usersRoutes);
app.use("/api/v1/imports", importsRoutes);
app.use("/api/v1/reconciliation", reconciliationRoutes);
app.use("/api/v1/receivables", receivablesRoutes);
app.use("/api/v1/payables", payablesRoutes);
app.use("/api/v1/transfers", transfersRoutes);
app.use("/api/v1/transactions", transactionsRoutes);
app.use("/api/v1/accounts", accountsRoutes);
app.use("/api/v1", structureRoutes);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes API
app.use("/api/v1/auth", authRoutes);

// Route de test
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Easy Finance API fonctionne correctement.",
  });
});

// Route inconnue
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route introuvable.",
  });
});

export default app;