
import mongoose from "mongoose";

const reconciliationSchema = new mongoose.Schema(
  {
    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },

    account: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FinancialAccount",
      required: true,
    },

    statement: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "BankStatement",
      required: true,
    },

    statementLine: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "BankStatementLine",
      required: true,
    },

    transaction: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Transaction",
      required: true,
    },

    reconciledBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    reconciledAt: {
      type: Date,
      default: Date.now,
    },

    status: {
      type: String,
      enum: ["matched", "cancelled"],
      default: "matched",
    },

    notes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

reconciliationSchema.index(
  { statementLine: 1, status: 1 },
  { unique: true, partialFilterExpression: { status: "matched" } }
);

export default mongoose.model("Reconciliation", reconciliationSchema);
