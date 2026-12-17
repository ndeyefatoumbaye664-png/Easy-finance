
import mongoose from "mongoose";

const bankStatementLineSchema = new mongoose.Schema(
  {
    statement: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "BankStatement",
      required: true,
    },

    account: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FinancialAccount",
      required: true,
    },

    transactionDate: {
      type: Date,
      required: true,
    },

    label: {
      type: String,
      required: true,
      trim: true,
    },

    reference: {
      type: String,
      trim: true,
      default: "",
    },

    amount: {
      type: Number,
      required: true,
    },

    type: {
      type: String,
      enum: ["incoming", "outgoing"],
      required: true,
    },

    reconciliationStatus: {
      type: String,
      enum: ["unmatched", "matched", "disputed"],
      default: "unmatched",
    },

    matchedTransaction: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Transaction",
      default: null,
    },

    matchedAt: {
      type: Date,
      default: null,
    },

    notes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

bankStatementLineSchema.index({ statement: 1, transactionDate: 1 });
bankStatementLineSchema.index({ account: 1, reconciliationStatus: 1 });

export default mongoose.model("BankStatementLine", bankStatementLineSchema);
