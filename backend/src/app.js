import cors from "cors";
import express from "express";
import { pool } from "./db/pool.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import { analyticsRoutes } from "./routes/analytics.routes.js";
import { assignmentRoutes } from "./routes/assignments.routes.js";
import { authRoutes } from "./routes/auth.routes.js";
import { courseRoutes } from "./routes/courses.routes.js";
import { groupRoutes } from "./routes/groups.routes.js";

const app = express();

// Browsers send the origin without a trailing slash, so remove one if it was configured.
app.use(cors({ origin: process.env.CLIENT_URL?.replace(/\/$/, "") }));
app.use(express.json());

app.get("/api/health", async (req, res) => {
  await pool.query("SELECT 1");
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/courses/:courseId", groupRoutes);
app.use("/api/assignments", assignmentRoutes);
app.use("/api/analytics", analyticsRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
