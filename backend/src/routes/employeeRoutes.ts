import { Router } from "express";
import {
    createEmployee,
    getDepartments,
} from "../controllers/employeeController.js";
import { requireUser } from "../middleware/requireUser.js";

export const employeeRoutes = Router();

employeeRoutes.get("/departments", getDepartments);
employeeRoutes.post("/employees", requireUser, createEmployee);
