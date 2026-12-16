
import mongoose from "mongoose";

const financialObligationSchema = new mongoose.Schema(
  {
    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    account: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FinancialAccount",
      default: null,
    },
    type: {
      type: String,
      enum: ["receivable", "payable"],
      required: true,
      index: true,
    },
    contactName: {
      type: String,
      trim: true,
      required: true,
    },
    contactEmail: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
    },
    contactPhone: {
      type: String,
      trim: true,
      default: "",
    },
    reference: {
      type: String,
      trim: true,
      uppercase: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 1,
      validate: Number.isSafeInteger,
    },
    paidAmount: {
      type: Number,
      default: 0,
      min: 0,
      validate: Number.isSafeInteger,
    },
    remainingAmount: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isSafeInteger,
    },
    issueDate: {
      type: Date,
      default: Date.now,
    },
    dueDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "partially_paid", "paid", "overdue", "cancelled"],
      default: "pending",
      index: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

financialObligationSchema.index(
  { organization: 1, type: 1, reference: 1 },
  { unique: true, sparse: true }
);

financialObligationSchema.index({ organization: 1, dueDate: 1, status: 1 });

export default mongoose.model(
  "FinancialObligation",
  financialObligationSchema
);
