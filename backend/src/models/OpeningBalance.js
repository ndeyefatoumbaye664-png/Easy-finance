import mongoose from "mongoose";

const openingBalanceSchema = new mongoose.Schema(
  {
    account: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FinancialAccount",
      required: true,
      unique: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isSafeInteger,
    },

    date: {
      type: Date,
      required: true,
    },

    description: {
      type: String,
      default: "Solde initial du compte",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("OpeningBalance", openingBalanceSchema);