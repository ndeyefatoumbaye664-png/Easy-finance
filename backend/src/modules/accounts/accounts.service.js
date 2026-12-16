import FinancialAccount from "../../models/FinancialAccount.js";
import OpeningBalance from "../../models/OpeningBalance.js";
import Organization from "../../models/Organization.js";
import Entity from "../../models/Entity.js";
import BusinessUnit from "../../models/BusinessUnit.js";
import Project from "../../models/Project.js";

const accountFields = [
  "name",
  "code",
  "type",
  "provider",
  "accountNumber",
  "currency",
  "description",
];

const validateOrganizationRelations = async (data) => {
  const organization = await Organization.findById(data.organization);

  if (!organization || organization.status !== "active") {
    throw new Error("Organisation introuvable ou inactive.");
  }

  if (data.entity) {
    const entity = await Entity.findOne({
      _id: data.entity,
      organization: data.organization,
      status: "active",
    });

    if (!entity) {
      throw new Error("Entité invalide pour cette organisation.");
    }
  }

  if (data.businessUnit) {
    const unit = await BusinessUnit.findOne({
      _id: data.businessUnit,
      organization: data.organization,
      entity: data.entity,
      status: "active",
    });

    if (!unit) {
      throw new Error("Unité opérationnelle invalide.");
    }
  }

  if (data.project) {
    const project = await Project.findOne({
      _id: data.project,
      organization: data.organization,
      entity: data.entity,
      businessUnit: data.businessUnit,
      status: "active",
    });

    if (!project) {
      throw new Error("Projet invalide pour cette organisation.");
    }
  }
};

export const createAccount = async (data, userId) => {
  await validateOrganizationRelations(data);

  const payload = {
    organization: data.organization,
    entity: data.entity || null,
    businessUnit: data.businessUnit || null,
    project: data.project || null,
    name: data.name.trim(),
    code: data.code.trim().toUpperCase(),
    type: data.type,
    provider: data.provider || null,
    accountNumber: data.accountNumber || null,
    currency: data.currency || "XOF",
    openingBalance: data.openingBalance,
    currentBalance: data.openingBalance,
    openingDate: data.openingDate || new Date(),
    description: data.description || "",
    createdBy: userId,
  };

  const account = await FinancialAccount.create(payload);

  try {
    await OpeningBalance.create({
      account: account._id,
      amount: data.openingBalance,
      date: payload.openingDate,
      description: "Solde initial du compte",
      createdBy: userId,
    });
  } catch (error) {
    // Évite de conserver un compte incomplet si l'historique initial échoue.
    await FinancialAccount.findByIdAndDelete(account._id);
    throw error;
  }

  return account;
};

export const getAccounts = async (filters = {}) => {
  const query = {};

  if (filters.organization) query.organization = filters.organization;
  if (filters.entity) query.entity = filters.entity;
  if (filters.businessUnit) query.businessUnit = filters.businessUnit;
  if (filters.project) query.project = filters.project;

  if (filters.type) query.type = filters.type;
  if (filters.status) query.status = filters.status;

  if (filters.search) {
    const safeSearch = filters.search.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    query.$or = [
      { name: { $regex: safeSearch, $options: "i" } },
      { code: { $regex: safeSearch, $options: "i" } },
      { provider: { $regex: safeSearch, $options: "i" } },
    ];
  }

  return FinancialAccount.find(query)
    .populate("organization", "name code")
    .populate("entity", "name code")
    .populate("businessUnit", "name code")
    .populate("project", "name code")
    .populate("createdBy", "firstName lastName")
    .sort({ createdAt: -1 });
};

export const getAccountById = async (id) => {
  const account = await FinancialAccount.findById(id)
    .populate("organization", "name code")
    .populate("entity", "name code")
    .populate("businessUnit", "name code")
    .populate("project", "name code")
    .populate("createdBy", "firstName lastName");

  if (!account) {
    throw new Error("Compte financier introuvable.");
  }

  return account;
};

export const updateAccount = async (id, data) => {
  const account = await FinancialAccount.findById(id);

  if (!account) {
    throw new Error("Compte financier introuvable.");
  }

  for (const field of accountFields) {
    if (data[field] !== undefined) {
      account[field] =
        typeof data[field] === "string"
          ? data[field].trim()
          : data[field];
    }
  }

  await account.save();

  return getAccountById(id);
};

export const updateAccountStatus = async (id, status) => {
  const account = await FinancialAccount.findById(id);

  if (!account) {
    throw new Error("Compte financier introuvable.");
  }

  account.status = status;
  await account.save();

  return getAccountById(id);
};

export const getAccountHistory = async (id) => {
  const account = await FinancialAccount.findById(id);

  if (!account) {
    throw new Error("Compte financier introuvable.");
  }

  const openingBalance = await OpeningBalance.findOne({
    account: id,
  }).populate("createdBy", "firstName lastName");

  // Les mouvements financiers seront ajoutés au journal
  // lors du développement du module Transactions.
  return {
    account: {
      id: account._id,
      name: account.name,
      currentBalance: account.currentBalance,
      currency: account.currency,
    },
    openingBalance,
    movements: [],
    message: "L'historique des transactions sera alimenté par le module Transactions.",
  };
};
export const getAccountSummary = async (organizationId) => {
  const filter = {};

  if (organizationId) {
    filter.organization = organizationId;
  }

  const accounts = await FinancialAccount.find(filter);

  const summary = {
    totalAccounts: accounts.length,
    activeAccounts: 0,
    inactiveAccounts: 0,
    bankBalance: 0,
    mobileMoneyBalance: 0,
    cashBalance: 0,
    totalBalance: 0,
  };

  for (const account of accounts) {
    if (account.status === "active") {
      summary.activeAccounts++;
    }

    if (account.status === "inactive") {
      summary.inactiveAccounts++;
    }

    if (account.type === "bank") {
      summary.bankBalance += account.currentBalance;
    }

    if (account.type === "mobile_money") {
      summary.mobileMoneyBalance += account.currentBalance;
    }

    if (account.type === "cash") {
      summary.cashBalance += account.currentBalance;
    }

    summary.totalBalance += account.currentBalance;
  }

  return summary;
};