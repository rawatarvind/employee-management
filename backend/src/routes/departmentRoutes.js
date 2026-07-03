import { Router } from "express";
import * as departmentController from "../controllers/departmentController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/authorize.js";

const router = Router();

// Create Department (Admin only)
router.post(
  "/",
  authenticate,
  authorize("admin"),
  departmentController.create
);

// Get All Departments
router.get(
  "/",
  authenticate,
  departmentController.getAll
);

// Get Department by ID
router.get(
  "/:id",
  authenticate,
  departmentController.getById
);

// Update Department (Admin only)
router.put(
  "/:id",
  authenticate,
  authorize("admin"),
  departmentController.update
);

// Delete Department (Admin only)
router.delete(
  "/:id",
  authenticate,
  authorize("admin"),
  departmentController.remove
);

export default router;
