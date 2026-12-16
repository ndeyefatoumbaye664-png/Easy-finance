import { Router } from "express";

import * as authController from "./auth.controller.js";

import {
  validateRegister,
  validateLogin,
  validateEmail,
  validateResetPassword,
} from "./auth.validator.js";

import {
  protect,
  authorize,
} from "../../middlewares/auth.middleware.js";

const router = Router();

// Création réservée aux administrateurs
router.post(
  "/register",
  protect,
  authorize("admin"),
  validateRegister,
  authController.register
);

// Connexion
router.post("/login", validateLogin, authController.login);

// Renouvellement du JWT
router.post("/refresh", authController.refresh);

// Déconnexion
router.post("/logout", protect, authController.logout);

// Mot de passe oublié
router.post(
  "/forgot-password",
  validateEmail,
  authController.forgotPassword
);

// Réinitialisation du mot de passe
router.post(
  "/reset-password/:token",
  validateResetPassword,
  authController.resetPassword
);

// Informations de l'utilisateur connecté
router.get("/me", protect, authController.me);

export default router;