import { Router } from "express";
import { protect, authorize } from "../../middlewares/auth.middleware.js";
import * as controller from "./structure.controller.js";

const router = Router();

// Pour cette première version, seul l'administrateur gère les structures.
router.use(protect, authorize("admin"));

const registerRoutes = (path, type) => {
  router.post(`/${path}`, controller.create(type));
  router.get(`/${path}`, controller.getAll(type));
  router.get(`/${path}/:id`, controller.getOne(type));
  router.patch(`/${path}/:id`, controller.update(type));
};

registerRoutes("organizations", "organizations");
registerRoutes("entities", "entities");
registerRoutes("business-units", "businessUnits");
registerRoutes("projects", "projects");

export default router;