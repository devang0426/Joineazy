import { Router } from "express";
import { getAnalytics } from "../controllers/analytics.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

export const analyticsRoutes = Router();

analyticsRoutes.get("/", requireAuth, requireRole("professor"), getAnalytics);
