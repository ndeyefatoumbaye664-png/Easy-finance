import { ROLE_PERMISSIONS } from "../config/permissions.js";

export const requirePermission = (...requiredPermissions) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentification requise.",
      });
    }

    const userPermissions =
      ROLE_PERMISSIONS[req.user.role] || [];

    if (userPermissions.includes("*")) {
      return next();
    }

    const hasPermission = requiredPermissions.every(
      (permission) => userPermissions.includes(permission)
    );

    if (!hasPermission) {
      return res.status(403).json({
        success: false,
        message: "Accès refusé. Permission insuffisante.",
      });
    }

    next();
  };
};