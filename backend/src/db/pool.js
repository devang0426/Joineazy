import pg from "pg";

export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// Neon closes idle connections. Without this listener that would crash the server.
pool.on("error", (err) => console.error("Idle database connection lost:", err.message));

// PostgreSQL's error code for breaking a UNIQUE or PRIMARY KEY rule.
export const UNIQUE_VIOLATION = "23505";

// Runs several queries as one unit: either all of them are saved, or none.
export async function withTransaction(work) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await work(client);
    await client.query("COMMIT");
    return result;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}
