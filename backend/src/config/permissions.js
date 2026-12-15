export const ROLES = {
  ADMIN: "admin",
  MANAGER: "manager",
  ACCOUNTANT: "accountant",
  USER: "user",
};

export const PERMISSIONS = {
  USERS_READ: "users:read",
  USERS_CREATE: "users:create",
  USERS_UPDATE: "users:update",
  USERS_DELETE: "users:delete",
  USERS_MANAGE: "users:manage",

  ACCOUNTS_READ: "accounts:read",
  ACCOUNTS_CREATE: "accounts:create",
  ACCOUNTS_UPDATE: "accounts:update",
  ACCOUNTS_DELETE: "accounts:delete",

  TRANSACTIONS_READ: "transactions:read",
  TRANSACTIONS_CREATE: "transactions:create",
  TRANSACTIONS_VALIDATE: "transactions:validate",

  REPORTS_READ: "reports:read",
  RECONCILIATION_READ: "reconciliation:read",
  
};

export const ROLE_PERMISSIONS = {
  admin: ["*"],

  manager: [
    "users:read",
    "accounts:read",
    "accounts:create",
    "accounts:update",
    "transactions:read",
    "transactions:create",
    "transactions:validate",
    "reports:read",
    "reconciliation:read",
  ],

  accountant: [
    "accounts:read",
    "transactions:read",
    "transactions:create",
    "reports:read",
    "reconciliation:read",
  ],

  user: [
    "accounts:read",
    "transactions:read",
  ],
};