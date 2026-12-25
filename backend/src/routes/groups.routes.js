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

export const groupRoutes = Router();

groupRoutes.use(requireAuth);

groupRoutes.get("/", requireRole("professor"), listGroups);
groupRoutes.post("/", requireRole("student"), validate(groupSchema), createGroup);
groupRoutes.get("/me", requireRole("student"), getMyGroup);
groupRoutes.post("/me/members", requireRole("student"), validate(memberSchema), addMember);
groupRoutes.delete("/me/members/:userId", requireRole("student"), removeMember);
