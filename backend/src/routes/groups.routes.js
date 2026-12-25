import { Router } from "express";
import { z } from "zod";
import { addMember, createGroup, getMyGroup, listGroups, removeMember } from "../controllers/groups.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const groupSchema = z.object({
  name: z
    .string("Enter a group name")
    .trim()
    .min(1, "Enter a group name")
    .max(60, "Group name must be at most 60 characters"),
});

const memberSchema = z.object({
  emailOrId: z.string("Enter an email or student ID").trim().min(1, "Enter an email or student ID"),
});

// Mounted at /api/courses/:courseId, so mergeParams gives these routes the course id.
export const groupRoutes = Router({ mergeParams: true });

groupRoutes.get("/groups", requireAuth, requireRole("professor"), listGroups);
groupRoutes.post("/groups", requireAuth, requireRole("student"), validate(groupSchema), createGroup);
groupRoutes.get("/group", requireAuth, requireRole("student"), getMyGroup);
groupRoutes.post("/group/members", requireAuth, requireRole("student"), validate(memberSchema), addMember);
groupRoutes.delete("/group/members/:userId", requireAuth, requireRole("student"), removeMember);
