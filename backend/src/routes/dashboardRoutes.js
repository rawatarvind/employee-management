import express from "express";
import { authenticate } from "../middleware/authMiddleware.js";
import { getStats } from "../controllers/dashboardController.js";

const router = express.Router();

router.get("/", authenticate, getStats);

export default router;
