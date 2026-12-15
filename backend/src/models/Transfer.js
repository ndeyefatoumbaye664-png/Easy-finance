
import mongoose from "mongoose";

const transferSchema = new mongoose.Schema(
  {
    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    sourceAccount: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FinancialAccount",
      required: true,
    },
    destinationAccount: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FinancialAccount",
      required: true,
    },
    reference: {
      type: String,
      trim: true,
      uppercase: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 1,
      validate: Number.isSafeInteger,
    },
    fees: {
      type: Number,
      default: 0,
      min: 0,
      validate: Number.isSafeInteger,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },
    transferDate: {
      type: Date,
      default: Date.now,
      required: true,
    },
    status: {
      type: String,
      enum: ["draft", "processing", "validated", "rejected"],
      default: "draft",
      index: true,
    },
    rejectionReason: {
      type: String,
      trim: true,
      default: "",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    validatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    validatedAt: {
      type: Date,
      default: null,
    },
    rejectedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    rejectedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

transferSchema.index(
  { organization: 1, reference: 1 },
  { unique: true, sparse: true }
);

transferSchema.index({ sourceAccount: 1, transferDate: -1 });
transferSchema.index({ destinationAccount: 1, transferDate: -1 });

export default mongoose.model("Transfer", transferSchema);
