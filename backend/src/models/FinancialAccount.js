import mongoose from "mongoose";

const financialAccountSchema = new mongoose.Schema(
  {
    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },

    entity: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Entity",
      default: null,
    },

    businessUnit: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "BusinessUnit",
      default: null,
    },

    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      default: null,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    code: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },

    type: {
      type: String,
      enum: ["bank", "mobile_money", "cash"],
      required: true,
    },

    provider: {
      type: String,
      trim: true,
      default: null,
    },

    accountNumber: {
      type: String,
      trim: true,
      default: null,
    },

    currency: {
      type: String,
      default: "XOF",
      uppercase: true,
    },

    openingBalance: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
      validate: Number.isSafeInteger,
    },

    currentBalance: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
      validate: Number.isSafeInteger,
    },

    openingDate: {
      type: Date,
      required: true,
      default: Date.now,
    },

    description: String,

    status: {
      type: String,
      enum: ["active", "inactive", "blocked"],
      default: "active",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

financialAccountSchema.index(
  { organization: 1, code: 1 },
  { unique: true }
);

export default mongoose.model(
  "FinancialAccount",
  financialAccountSchema
);