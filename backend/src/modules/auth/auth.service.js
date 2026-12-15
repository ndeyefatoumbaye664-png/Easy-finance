import User from "../../models/User.js";
import {
  generateAccessToken,
  generateRefreshToken,
  generateRandomToken,
  hashToken,
} from "../../utils/generateToken.js";
import { sendResetPasswordEmail } from "../../config/mail.js";

const publicUser = (user) => ({
  id: user._id,
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email,
  role: user.role,
  status: user.status,
});

export const registerUser = async (data) => {
  const existingUser = await User.findOne({
    email: data.email.toLowerCase(),
  });

  if (existingUser) {
    throw new Error("Cette adresse e-mail est déjà utilisée.");
  }

  const allowedRoles = [
    "manager",
    "accountant",
    "user",
  ];

  const role = data.role || "user";

  if (!allowedRoles.includes(role)) {
    throw new Error("Rôle non autorisé pour cette création.");
  }

  const user = await User.create({
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    password: data.password,
    role,
  });

  return publicUser(user);
};

export const loginUser = async (email, password) => {
  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.comparePassword(password))) {
    throw new Error("Adresse e-mail ou mot de passe incorrect.");
  }

  if (user.status !== "active") {
    throw new Error("Votre compte est désactivé.");
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  user.refreshTokenHash = hashToken(refreshToken);
  await user.save();

  return {
    user: publicUser(user),
    accessToken,
    refreshToken,
  };
};

export const refreshUserToken = async (refreshToken) => {
  const jwt = await import("jsonwebtoken");
  let decoded;

  try {
    decoded = jwt.default.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET
    );
  } catch {
    throw new Error("Session expirée. Veuillez vous reconnecter.");
  }

  if (decoded.type !== "refresh") {
    throw new Error("Token de renouvellement invalide.");
  }

  const user = await User.findById(decoded.id).select("+refreshTokenHash");

  if (
    !user ||
    user.status !== "active" ||
    !user.refreshTokenHash ||
    user.refreshTokenHash !== hashToken(refreshToken)
  ) {
    throw new Error("Session invalide. Veuillez vous reconnecter.");
  }

  const newAccessToken = generateAccessToken(user);
  const newRefreshToken = generateRefreshToken(user);

  user.refreshTokenHash = hashToken(newRefreshToken);
  await user.save();

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  };
};

export const logoutUser = async (userId) => {
  await User.findByIdAndUpdate(userId, {
    $set: { refreshTokenHash: null },
  });
};

export const forgotPassword = async (email) => {
  const user = await User.findOne({ email });

  // Ne pas révéler si une adresse e-mail possède un compte.
  if (!user || user.status !== "active") return;

  const resetToken = generateRandomToken();

  user.resetPasswordTokenHash = hashToken(resetToken);
  user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);

  await user.save();

  const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

  try {
    await sendResetPasswordEmail(user.email, resetUrl);
  } catch (error) {
    user.resetPasswordTokenHash = null;
    user.resetPasswordExpires = null;
    await user.save();
    throw new Error("Impossible d'envoyer l'e-mail de réinitialisation.");
  }
};

export const resetPassword = async (token, newPassword) => {
  const tokenHash = hashToken(token);

  const user = await User.findOne({
    resetPasswordTokenHash: tokenHash,
    resetPasswordExpires: { $gt: new Date() },
  }).select("+resetPasswordTokenHash +resetPasswordExpires");

  if (!user) {
    throw new Error("Lien invalide ou expiré.");
  }

  user.password = newPassword;
  user.resetPasswordTokenHash = null;
  user.resetPasswordExpires = null;
  user.refreshTokenHash = null;

  await user.save();

  return true;
};

export const getCurrentUser = (user) => publicUser(user);