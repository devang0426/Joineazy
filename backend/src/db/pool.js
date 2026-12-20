import pg from "pg";

export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// Neon closes idle connections. Without this listener that would crash the server.
pool.on("error", (err) => console.error("Idle database connection lost:", err.message));
