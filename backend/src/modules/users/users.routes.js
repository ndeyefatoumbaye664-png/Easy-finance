import { Router } from "express";

import * as usersController from "./users.controller.js";

import { protect } from "../../middlewares/auth.middleware.js";
import { requirePermission } from "../../middlewares/permission.middleware.js";

import {
  validateUserId,
  validateUpdateUser,
  validateRole,
  validateStatus,
} from "./users.validator.js";

const router = Router();

// Toutes les routes nécessitent une authentification.
router.use(protect);

// Liste des utilisateurs
router.get(
  "/",
  requirePermission("users:read"),
  usersController.getUsers
);

// Détails d'un utilisateur
router.get(
  "/:id",
  validateUserId,
  requirePermission("users:read"),
  usersController.getUser
);

// Modifier les informations
router.patch(
  "/:id",
  validateUserId,
  validateUpdateUser,
  requirePermission("users:update"),
  usersController.updateUser
);

// Modifier le rôle
router.patch(
  "/:id/role",
  validateUserId,
  validateRole,
  requirePermission("users:manage"),
  usersController.updateUserRole
);

// Activer ou désactiver un compte
router.patch(
  "/:id/status",
  validateUserId,
  validateStatus,
  requirePermission("users:manage"),
  usersController.updateUserStatus
);

export default router;