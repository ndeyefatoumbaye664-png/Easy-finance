import * as authService from "./auth.service.js";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/api/v1/auth",
};

const setRefreshCookie = (res, token) => {
  res.cookie("refreshToken", token, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

const clearRefreshCookie = (res) => {
  res.clearCookie("refreshToken", cookieOptions);
};

export const register = async (req, res) => {
  try {
    const user = await authService.registerUser(req.body);

    res.status(201).json({
      success: true,
      message: "Utilisateur créé avec succès.",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const result = await authService.loginUser(
      req.body.email,
      req.body.password
    );

    setRefreshCookie(res, result.refreshToken);

    res.status(200).json({
      success: true,
      message: "Connexion réussie.",
      data: {
        user: result.user,
        accessToken: result.accessToken,
      },
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};

export const refresh = async (req, res) => {
  try {
    const token = req.cookies?.refreshToken;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Session expirée. Veuillez vous reconnecter.",
      });
    }

    const result = await authService.refreshUserToken(token);

    setRefreshCookie(res, result.refreshToken);

    res.status(200).json({
      success: true,
      data: {
        accessToken: result.accessToken,
      },
    });
  } catch (error) {
    clearRefreshCookie(res);

    res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};

export const logout = async (req, res) => {
  try {
    await authService.logoutUser(req.user._id);

    clearRefreshCookie(res);

    res.status(200).json({
      success: true,
      message: "Déconnexion réussie.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur pendant la déconnexion.",
    });
  }
};

export const forgotPassword = async (req, res) => {
  try {
    await authService.forgotPassword(req.body.email);

    res.status(200).json({
      success: true,
      message:
        "Si cette adresse est associée à un compte, un e-mail de réinitialisation sera envoyé.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const resetPassword = async (req, res) => {
  try {
    await authService.resetPassword(
      req.params.token,
      req.body.password
    );

    clearRefreshCookie(res);

    res.status(200).json({
      success: true,
      message: "Votre mot de passe a été réinitialisé.",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const me = async (req, res) => {
  res.status(200).json({
    success: true,
    data: authService.getCurrentUser(req.user),
  });
};