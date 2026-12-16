
export const ROLES = {
  ADMIN: "admin",
  MANAGER: "manager",
  ACCOUNTANT: "accountant",
  USER: "user",
};

export const PERMISSIONS = [
  // Utilisateurs
  "users:read",
  "users:update",
  "users:manage",

  // Comptes
  "accounts:read",
  "accounts:create",
  "accounts:update",
  "accounts:delete",

  // Transactions
  "transactions:read",
  "transactions:create",
  "transactions:update",
  "transactions:delete",
  "transactions:validate",
  "transactions:reject",

  // Transferts
  "transfers:read",
  "transfers:create",
  "transfers:update",
  "transfers:delete",
  "transfers:validate",
  "transfers:reject",

  // Créances clients
  "receivables:read",
  "receivables:create",
  "receivables:update",
  "receivables:delete",
  "receivables:payment",

  // Dettes fournisseurs
  "payables:read",
  "payables:create",
  "payables:update",
  "payables:delete",
  "payables:payment",

  // Rapports
  "reports:read",
  "reports:create",
  "reports:export",

  // Rapprochement
  "reconciliation:read",
  "reconciliation:create",
  "reconciliation:update",
  "reconciliation:validate",
];
export const ROLE_PERMISSIONS = {
  admin: ["*"],

  manager: [
    "users:read",

    "accounts:read",
    "accounts:create",
    "accounts:update",

    "transactions:read",
    "transactions:create",
    "transactions:update",
    "transactions:validate",
    "transactions:reject",

    "transfers:read",
    "transfers:create",
    "transfers:update",
    "transfers:validate",
    "transfers:reject",

    "receivables:read",
    "receivables:create",
    "receivables:update",
    "receivables:payment",

    "payables:read",
    "payables:create",
    "payables:update",
    "payables:payment",

    "reports:read",
    "reports:create",
    "reports:export",

    "reconciliation:read",
    "reconciliation:create",
    "reconciliation:update",
    "reconciliation:validate",
  ],

  accountant: [
    "accounts:read",
    "accounts:create",
    "accounts:update",

    "transactions:read",
    "transactions:create",
    "transactions:update",

    "transfers:read",
    "transfers:create",
    "transfers:update",

    "receivables:read",
    "receivables:create",
    "receivables:payment",

    "payables:read",
    "payables:create",
    "payables:payment",

    "reports:read",
    "reports:create",
    "reports:export",

    "reconciliation:read",
    "reconciliation:create",
    "reconciliation:update",
  ],

  user: [
    "accounts:read",
    "transactions:read",
    "transfers:read",
    "receivables:read",
    "payables:read",
  ],
};