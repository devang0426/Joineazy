import { Router } from "express";
import { z } from "zod";
import { getMe, login, register } from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const email = z.string("Enter your email").trim().toLowerCase().pipe(z.email("Enter a valid email"));

const registerSchema = z.object({
  name: z.string("Enter your name").trim().min(1, "Enter your name"),
  email,
  studentId: z
    .string("Enter your student ID")
    .trim()
    .toUpperCase()
    .min(1, "Enter your student ID")
    .regex(/^[A-Z0-9/-]+$/, "Student ID can only contain letters, numbers, - and /"),
  password: z
    .string("Enter a password")
    .min(8, "Password must be at least 8 characters")
    .max(72, "Password must be at most 72 characters"),
});

const loginSchema = z.object({
  email,
  password: z.string("Enter your password").min(1, "Enter your password"),
});

export const authRoutes = Router();

authRoutes.post("/register", validate(registerSchema), register);
authRoutes.post("/login", validate(loginSchema), login);
authRoutes.get("/me", requireAuth, getMe);
