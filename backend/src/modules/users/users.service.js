import User from "../../models/User.js";

const allowedRoles = ["admin", "manager", "accountant", "user"];

export const getUsers = async ({ search, role, status, page = 1, limit = 10 }) => {
  const filter = {};

  if (search) {
    const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.$or = [
      { firstName: { $regex: safeSearch, $options: "i" } },
      { lastName: { $regex: safeSearch, $options: "i" } },
      { email: { $regex: safeSearch, $options: "i" } },
    ];
  }

  if (role && allowedRoles.includes(role)) {
    filter.role = role;
  }

  if (status && ["active", "inactive"].includes(status)) {
    filter.status = status;
  }

  const currentPage = Math.max(1, Number(page) || 1);
  const pageSize = Math.min(100, Math.max(1, Number(limit) || 10));

  const [users, total] = await Promise.all([
    User.find(filter)
      .select("firstName lastName email role status createdAt updatedAt")
      .sort({ createdAt: -1 })
      .skip((currentPage - 1) * pageSize)
      .limit(pageSize),

    User.countDocuments(filter),
  ]);

  return {
    users,
    pagination: {
      total,
      page: currentPage,
      limit: pageSize,
      totalPages: Math.ceil(total / pageSize),
    },
  };
};

export const getUserById = async (userId) => {
  const user = await User.findById(userId).select(
    "firstName lastName email role status createdAt updatedAt"
  );

  if (!user) {
    throw new Error("Utilisateur introuvable.");
  }

  return user;
};

export const updateUser = async (userId, data) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error("Utilisateur introuvable.");
  }

  if (data.firstName !== undefined) {
    user.firstName = data.firstName.trim();
  }

  if (data.lastName !== undefined) {
    user.lastName = data.lastName.trim();
  }

  if (data.email !== undefined) {
    user.email = data.email.trim().toLowerCase();
  }

  await user.save();

  return getUserById(userId);
};

export const updateUserRole = async (userId, role, currentUserId) => {
  if (!allowedRoles.includes(role)) {
    throw new Error("Rôle invalide.");
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new Error("Utilisateur introuvable.");
  }

  if (user._id.toString() === currentUserId && role !== "admin") {
    throw new Error("Vous ne pouvez pas retirer votre propre rôle administrateur.");
  }

  if (user.role === "admin" && role !== "admin") {
    const adminCount = await User.countDocuments({
      role: "admin",
      status: "active",
    });

    if (adminCount <= 1) {
      throw new Error("Impossible de retirer le rôle du dernier administrateur actif.");
    }
  }

  user.role = role;
  await user.save();

  return getUserById(userId);
};

export const updateUserStatus = async (userId, status, currentUserId) => {
  if (!["active", "inactive"].includes(status)) {
    throw new Error("Statut invalide.");
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new Error("Utilisateur introuvable.");
  }

  if (user._id.toString() === currentUserId && status === "inactive") {
    throw new Error("Vous ne pouvez pas désactiver votre propre compte.");
  }

  if (user.role === "admin" && status === "inactive") {
    const adminCount = await User.countDocuments({
      role: "admin",
      status: "active",
    });

    if (adminCount <= 1) {
      throw new Error("Impossible de désactiver le dernier administrateur actif.");
    }
  }

  user.status = status;

  // Révoquer sa session si son compte est désactivé.
  if (status === "inactive") {
    user.refreshTokenHash = null;
  }

  await user.save();

  return getUserById(userId);
};