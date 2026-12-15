import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import User from "../models/User.js";

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const email = process.env.ADMIN_EMAIL?.toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password || password.length < 12) {
      throw new Error(
        "Définis ADMIN_EMAIL et ADMIN_PASSWORD (12 caractères minimum) dans .env."
      );
    }

    const existingAdmin = await User.findOne({ email });

    if (existingAdmin) {
      console.log("Cet utilisateur existe déjà.");
      return;
    }

    await User.create({
      firstName: "Administrateur",
      lastName: "Easy Finance",
      email,
      password,
      role: "admin",
      status: "active",
    });

    console.log("Premier administrateur créé avec succès.");
  } catch (error) {
    console.error("Erreur :", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();