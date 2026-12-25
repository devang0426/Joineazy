import { Router } from "express";
import { getCourse, listCourses } from "../controllers/courses.controller.js";
import { requireAuth } from "../middleware/auth.js";

export const courseRoutes = Router();

courseRoutes.use(requireAuth);

courseRoutes.get("/", listCourses);
courseRoutes.get("/:id", getCourse);
