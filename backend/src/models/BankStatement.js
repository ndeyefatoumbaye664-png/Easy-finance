
import mongoose from "mongoose";

const bankStatementSchema = new mongoose.Schema(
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

    fileName: {
      type: String,
      required: true,
    },

    periodStart: {
      type: Date,
    },

    periodEnd: {
      type: Date,
    },

    importedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["imported", "processing", "reconciled", "failed"],
      default: "imported",
    },

    totalLines: {
      type: Number,
      default: 0,
    },

    reconciledLines: {
      type: Number,
      default: 0,
    },

    unmatchedLines: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export default mongoose.model("BankStatement", bankStatementSchema);
