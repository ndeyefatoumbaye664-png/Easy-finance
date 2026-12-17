
import mongoose from "mongoose";
import { parse } from "csv-parse/sync";

import FinancialAccount from "../../models/FinancialAccount.js";
import BankStatement from "../../models/BankStatement.js";
import BankStatementLine from "../../models/BankStatementLine.js";

const parseDate = (value) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new Error(`Date invalide dans le fichier CSV : ${value}`);
  }

  return date;
};

const parseAmount = (value) => {
  const amount = Number(String(value).replace(/\s/g, "").replace(",", "."));

  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error(`Montant invalide dans le fichier CSV : ${value}`);
  }

  return Math.round(amount);
};

export const importBankStatement = async ({
  file,
  accountId,
  periodStart,
  periodEnd,
  userId,
}) => {
  if (!file) {
    throw new Error("Veuillez sélectionner un fichier CSV.");
  }

  if (!mongoose.Types.ObjectId.isValid(accountId)) {
    throw new Error("Identifiant du compte invalide.");
  }

  const account = await FinancialAccount.findById(accountId);

  if (!account) {
    throw new Error("Compte financier introuvable.");
  }

  if (account.status !== "active") {
    throw new Error("Ce compte n'est pas actif.");
  }

  const records = parse(file.buffer, {
    columns: true,
    skip_empty_lines: true,
    bom: true,
    trim: true,
    delimiter: ",",
  });

  if (!records.length) {
    throw new Error("Le fichier CSV ne contient aucune opération.");
  }

  const requiredColumns = ["date", "label", "amount", "type"];

  const columns = Object.keys(records[0]).map((column) =>
    column.trim().toLowerCase()
  );

  const missingColumns = requiredColumns.filter(
    (column) => !columns.includes(column)
  );

  if (missingColumns.length) {
    throw new Error(
      `Colonnes manquantes dans le CSV : ${missingColumns.join(", ")}`
    );
  }

  const lines = records.map((record, index) => {
    const normalized = {};

    for (const [key, value] of Object.entries(record)) {
      normalized[key.trim().toLowerCase()] = value;
    }

    const type = String(normalized.type).toLowerCase();

    if (!["incoming", "outgoing"].includes(type)) {
      throw new Error(
        `Type invalide à la ligne ${index + 2}. Utilisez incoming ou outgoing.`
      );
    }

    if (!normalized.label?.trim()) {
      throw new Error(`Libellé manquant à la ligne ${index + 2}.`);
    }

    return {
      transactionDate: parseDate(normalized.date),
      label: normalized.label.trim(),
      amount: parseAmount(normalized.amount),
      type,
      reference: normalized.reference || "",
    };
  });

  const statement = await BankStatement.create({
    organization: account.organization,
    account: account._id,
    fileName: file.originalname,
    periodStart: periodStart ? parseDate(periodStart) : undefined,
    periodEnd: periodEnd ? parseDate(periodEnd) : undefined,
    importedBy: userId,
    status: "processing",
    totalLines: lines.length,
  });

  try {
    await BankStatementLine.insertMany(
      lines.map((line) => ({
        ...line,
        statement: statement._id,
        account: account._id,
      }))
    );

    statement.status = "imported";
    statement.unmatchedLines = lines.length;

    await statement.save();

    return {
      statement,
      totalLines: lines.length,
    };
  } catch (error) {
    await BankStatementLine.deleteMany({
      statement: statement._id,
    });

    await BankStatement.findByIdAndDelete(statement._id);

    throw error;
  }
};
