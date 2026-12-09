import { Router } from "express";
import {
    createRole,
    getRoles,
} from "../controllers/organizationController.js";
import { requireUser } from "../middleware/requireUser.js";

export const organizationRoutes = Router();

organizationRoutes.get("/roles", getRoles);
organizationRoutes.post("/roles", requireUser, createRole);