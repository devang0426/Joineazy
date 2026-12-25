import { Router } from "express";
import { z } from "zod";
import {
  confirmSubmission,
  createAssignment,
  getAssignment,
  listSubmissions,
  updateAssignment,
} from "../controllers/assignments.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

// Used for edits. The course is fixed, so only a new assignment names one.
const assignmentSchema = z.object({
  title: z
    .string("Enter a title")
    .trim()
    .min(1, "Enter a title")
    .max(120, "Title must be at most 120 characters"),
  description: z.string("Enter a description").trim().min(1, "Enter a description"),
  dueDate: z.iso.datetime("Choose a due date"),
  onedriveLink: z.url({ protocol: /^https$/, error: "Enter a full link starting with https://" }),
  type: z.enum(["individual", "group"], "Choose Individual or Group"),
});

const newAssignmentSchema = assignmentSchema.extend({
  courseId: z.int("Choose a course"),
});

export const assignmentRoutes = Router();

assignmentRoutes.use(requireAuth);

assignmentRoutes.get("/:id", getAssignment);
assignmentRoutes.post("/", requireRole("professor"), validate(newAssignmentSchema), createAssignment);
assignmentRoutes.put("/:id", requireRole("professor"), validate(assignmentSchema), updateAssignment);
assignmentRoutes.post("/:id/submission", requireRole("student"), confirmSubmission);
assignmentRoutes.get("/:id/submissions", requireRole("professor"), listSubmissions);
