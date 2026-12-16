import * as usersService from "./users.service.js";

export const getUsers = async (req, res) => {
  try {
    const result = await usersService.getUsers(req.query);

    res.status(200).json({
      success: true,
      message: "Liste des utilisateurs récupérée.",
      data: result.users,
      pagination: result.pagination,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getUser = async (req, res) => {
  try {
    const user = await usersService.getUserById(req.params.id);

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateUser = async (req, res) => {
  try {
    const user = await usersService.updateUser(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Utilisateur modifié avec succès.",
      data: user,
    });
  } catch (error) {
    res.status(error.code === 11000 ? 409 : 400).json({
      success: false,
      message:
        error.code === 11000
          ? "Cette adresse e-mail est déjà utilisée."
          : error.message,
    });
  }
};

export const updateUserRole = async (req, res) => {
  try {
    const user = await usersService.updateUserRole(
      req.params.id,
      req.body.role,
      req.user._id.toString()
    );

    res.status(200).json({
      success: true,
      message: "Rôle modifié avec succès.",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateUserStatus = async (req, res) => {
  try {
    const user = await usersService.updateUserStatus(
      req.params.id,
      req.body.status,
      req.user._id.toString()
    );

    res.status(200).json({
      success: true,
      message: "Statut du compte modifié avec succès.",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};