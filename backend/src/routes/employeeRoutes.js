import express from "express";

import * as employeeController from "../controllers/employeeController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/authorize.js";
import validationMiddleware from "../middleware/validationMiddleware.js";
import { createEmployeeValidator } from "../validators/employeeValidator.js";

const router = express.Router();

// Create Employee (Admin only)
router.post(
  "/",
  authenticate,
  authorize("admin"),
  createEmployeeValidator,
  validationMiddleware,
  employeeController.create
);

// Get all employees
router.get("/", authenticate, employeeController.getAll);

// Get employee by ID
router.get("/:id", authenticate, employeeController.getById);

// Update employee (Admin only)
router.put(
  "/:id",
  authenticate,
  authorize("admin"),
  employeeController.update
);

// Delete employee (Admin only)
router.delete(
  "/:id",
  authenticate,
  authorize("admin"),
  employeeController.remove
);

export default router;
