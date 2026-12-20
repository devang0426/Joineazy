import { pool } from "../db/pool.js";

const publicColumns = `id, name, email, student_id AS "studentId", role`;

export async function createStudent({ name, email, studentId, passwordHash }) {
  const { rows } = await pool.query(
    `INSERT INTO users (name, email, student_id, password_hash, role)
     VALUES ($1, $2, $3, $4, 'student')
     RETURNING ${publicColumns}`,
    [name, email, studentId, passwordHash]
  );
  return rows[0];
}

export async function findUserById(id) {
  const { rows } = await pool.query(`SELECT ${publicColumns} FROM users WHERE id = $1`, [id]);
  return rows[0];
}

// The only query that returns the password hash. Used to check a login.
export async function findUserForLogin(email) {
  const { rows } = await pool.query(
    `SELECT ${publicColumns}, password_hash AS "passwordHash" FROM users WHERE email = $1`,
    [email]
  );
  return rows[0];
}

export async function findStudentByEmailOrId(emailOrId) {
  const { rows } = await pool.query(
    `SELECT ${publicColumns} FROM users
     WHERE role = 'student' AND (email = LOWER($1) OR student_id = UPPER($1))`,
    [emailOrId]
  );
  return rows[0];
}
