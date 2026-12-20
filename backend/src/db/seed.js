import bcrypt from "bcryptjs";
import { pool } from "./pool.js";

// Demo accounts. They all share this password.
const DEMO_PASSWORD = "password123";

const users = [
  { name: "Prof. Meera Rao", email: "professor@joineazy.test", studentId: null, role: "admin" },
  { name: "Asha Verma", email: "asha@joineazy.test", studentId: "S101", role: "student" },
  { name: "Rohan Gupta", email: "rohan@joineazy.test", studentId: "S102", role: "student" },
  { name: "Neha Singh", email: "neha@joineazy.test", studentId: "S103", role: "student" },
  { name: "Devang Sharma", email: "devang@joineazy.test", studentId: "S104", role: "student" },
  { name: "Isha Patel", email: "isha@joineazy.test", studentId: "S105", role: "student" },
];

const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);

for (const user of users) {
  await pool.query(
    `INSERT INTO users (name, email, student_id, password_hash, role)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT DO NOTHING`,
    [user.name, user.email, user.studentId, passwordHash, user.role]
  );
}
await pool.end();

console.log(`Demo accounts are ready. Password: ${DEMO_PASSWORD}`);
