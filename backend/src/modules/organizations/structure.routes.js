import { Router } from "express";
import { protect, authorize } from "../../middlewares/auth.middleware.js";
import * as controller from "./structure.controller.js";

const router = Router();

const adminOnly = [protect, authorize("admin")];

const registerRoutes = (path, type) => {
  router.post(`/${path}`, ...adminOnly, controller.create(type));
  router.get(`/${path}`, ...adminOnly, controller.getAll(type));
  router.get(`/${path}/:id`, ...adminOnly, controller.getOne(type));
  router.patch(`/${path}/:id`, ...adminOnly, controller.update(type));
};

registerRoutes("organizations", "organizations");
registerRoutes("entities", "entities");
registerRoutes("business-units", "businessUnits");
registerRoutes("projects", "projects");

export default router;