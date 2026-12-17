
import mongoose from "mongoose";

import BankStatement from "../../models/BankStatement.js";
import BankStatementLine from "../../models/BankStatementLine.js";
import FinancialAccount from "../../models/FinancialAccount.js";
import Transaction from "../../models/Transaction.js";
import Reconciliation from "../../models/Reconciliation.js";

export const autoReconcileStatement = async (statementId, userId) => {
  if (!mongoose.Types.ObjectId.isValid(statementId)) {
    throw new Error("Identifiant du relevé invalide.");
  }

  const statement = await BankStatement.findById(statementId);

  if (!statement) {
    throw new Error("Relevé bancaire introuvable.");
  }

  if (statement.status === "failed") {
    throw new Error("Ce relevé ne peut pas être rapproché.");
  }

  const account = await FinancialAccount.findById(statement.account);

  if (!account) {
    throw new Error("Compte financier introuvable.");
  }

  const unmatchedLines = await BankStatementLine.find({
    statement: statement._id,
    reconciliationStatus: "unmatched",
  });

  let matchedCount = 0;
  let unmatchedCount = 0;

  for (const line of unmatchedLines) {
    const startOfDay = new Date(line.transactionDate);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(line.transactionDate);
    endOfDay.setHours(23, 59, 59, 999);

    const alreadyReconciled = await Reconciliation.findOne({
      account: statement.account,
      transaction: {
        $exists: true,
      },
      status: "matched",
    });

    const usedTransactions = alreadyReconciled
      ? await Reconciliation.find({
          account: statement.account,
          status: "matched",
        }).distinct("transaction")
      : [];

    const transaction = await Transaction.findOne({
      account: statement.account,
      amount: line.amount,
      type: line.type,
      status: "validated",
      transactionDate: {
        $gte: startOfDay,
        $lte: endOfDay,
      },
      _id: { $nin: usedTransactions },
    });

    if (!transaction) {
      unmatchedCount++;
      continue;
    }

    try {
      await Reconciliation.create({
        organization: statement.organization,
        account: statement.account,
        statement: statement._id,
        statementLine: line._id,
        transaction: transaction._id,
        reconciledBy: userId,
        status: "matched",
      });

      line.reconciliationStatus = "matched";
      line.matchedTransaction = transaction._id;
      line.matchedAt = new Date();

      await line.save();

      matchedCount++;
    } catch (error) {
      // Une opération déjà rapprochée ne doit pas être comptée deux fois.
      if (error.code === 11000) {
        unmatchedCount++;
        continue;
      }

      throw error;
    }
  }

  const totalLines = await BankStatementLine.countDocuments({
    statement: statement._id,
  });

  const finalMatchedCount = await BankStatementLine.countDocuments({
    statement: statement._id,
    reconciliationStatus: "matched",
  });

  const finalUnmatchedCount = await BankStatementLine.countDocuments({
    statement: statement._id,
    reconciliationStatus: "unmatched",
  });

  statement.totalLines = totalLines;
  statement.reconciledLines = finalMatchedCount;
  statement.unmatchedLines = finalUnmatchedCount;

  statement.status =
    finalUnmatchedCount === 0 ? "reconciled" : "imported";

  await statement.save();

  return {
    statementId: statement._id,
    totalLines,
    matchedCount: finalMatchedCount,
    unmatchedCount: finalUnmatchedCount,
    message: `${matchedCount} nouvelle(s) opération(s) rapprochée(s).`,
  };
};

export const getBankStatements = async (filters = {}) => {
  const page = Math.max(1, Number(filters.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(filters.limit) || 10));
  const skip = (page - 1) * limit;

  const query = {};

  if (filters.accountId) {
    if (!mongoose.Types.ObjectId.isValid(filters.accountId)) {
      throw new Error("Identifiant du compte invalide.");
    }

    query.account = filters.accountId;
  }

  if (filters.status) {
    query.status = filters.status;
  }

  const [statements, total] = await Promise.all([
    BankStatement.find(query)
      .populate("account", "name type provider")
      .populate("importedBy", "firstName lastName email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    BankStatement.countDocuments(query),
  ]);

  return {
    statements,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getBankStatementDetails = async (statementId) => {
  if (!mongoose.Types.ObjectId.isValid(statementId)) {
    throw new Error("Identifiant du relevé invalide.");
  }

  const statement = await BankStatement.findById(statementId)
    .populate("account", "name type provider currentBalance")
    .populate("importedBy", "firstName lastName email");

  if (!statement) {
    throw new Error("Relevé bancaire introuvable.");
  }

  const lines = await BankStatementLine.find({
    statement: statement._id,
  })
    .populate("matchedTransaction", "reference amount type transactionDate")
    .sort({ transactionDate: -1 });

  return {
    statement,
    lines,
    summary: {
      total: lines.length,
      matched: lines.filter(
        (line) => line.reconciliationStatus === "matched"
      ).length,
      unmatched: lines.filter(
        (line) => line.reconciliationStatus === "unmatched"
      ).length,
      disputed: lines.filter(
        (line) => line.reconciliationStatus === "disputed"
      ).length,
    },
  };
};
