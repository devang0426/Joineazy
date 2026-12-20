import { Router } from "express";
import { z } from "zod";
import {
  confirmSubmission,
  createAssignment,
  getAssignment,
  listAssignments,
  listSubmissions,
  updateAssignment,
} from "../controllers/assignments.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const assignmentSchema = z
  .object({
    title: z
      .string("Enter a title")
      .trim()
      .min(1, "Enter a title")
      .max(120, "Title must be at most 120 characters"),
    description: z.string("Enter a description").trim().min(1, "Enter a description"),
    dueDate: z.iso.datetime("Choose a due date"),
    onedriveLink: z.url({ protocol: /^https$/, error: "Enter a full link starting with https://" }),
    assignedTo: z.enum(["all", "groups"], "Choose who receives this assignment"),
    groupIds: z.array(z.int(), "Choose valid groups").default([]),
  })
  .refine(({ assignedTo, groupIds }) => assignedTo === "all" || groupIds.length > 0, "Choose at least one group")
  .transform((assignment) => (assignment.assignedTo === "all" ? { ...assignment, groupIds: [] } : assignment));

export const assignmentRoutes = Router();

assignmentRoutes.use(requireAuth);

assignmentRoutes.get("/", listAssignments);
assignmentRoutes.get("/:id", getAssignment);
assignmentRoutes.post("/", requireRole("admin"), validate(assignmentSchema), createAssignment);
assignmentRoutes.put("/:id", requireRole("admin"), validate(assignmentSchema), updateAssignment);
assignmentRoutes.post("/:id/submission", requireRole("student"), confirmSubmission);
assignmentRoutes.get("/:id/submissions", requireRole("admin"), listSubmissions);
