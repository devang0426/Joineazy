import { pool } from "../db/pool.js";

// The assignments given to this student ($1). "members" is the student's whole
// group, with each person's confirmation time.
const selectForStudent = `
  SELECT a.id, a.title, a.description, a.due_date AS "dueDate",
         a.onedrive_link AS "onedriveLink", mine.confirmed_at AS "confirmedAt",
         (
           SELECT COALESCE(
             json_agg(json_build_object('id', u.id, 'name', u.name, 'confirmedAt', es.confirmed_at) ORDER BY u.name),
             '[]'
           )
           FROM expected_submissions es
           JOIN users u ON u.id = es.user_id
           WHERE es.assignment_id = a.id AND es.group_id = mine.group_id
         ) AS members
  FROM expected_submissions mine
  JOIN assignments a ON a.id = mine.assignment_id
  WHERE mine.user_id = $1`;

export async function listAssignmentsForStudent(userId) {
  const { rows } = await pool.query(`${selectForStudent} ORDER BY a.due_date, a.id`, [userId]);
  return rows;
}

export async function findAssignmentForStudent(assignmentId, userId) {
  const { rows } = await pool.query(`${selectForStudent} AND a.id = $2`, [userId, assignmentId]);
  return rows[0];
}

// Confirming a second time changes nothing, so the first time is kept.
export async function confirmSubmission(assignmentId, userId) {
  await pool.query(
    `INSERT INTO submissions (assignment_id, user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
    [assignmentId, userId]
  );
}

// Every student who should submit this assignment. Students without a group come last.
export async function listSubmissions(assignmentId) {
  const { rows } = await pool.query(
    `SELECT u.id, u.name, u.student_id AS "studentId", g.id AS "groupId",
            g.name AS "groupName", es.confirmed_at AS "confirmedAt"
     FROM expected_submissions es
     JOIN users u ON u.id = es.user_id
     LEFT JOIN groups g ON g.id = es.group_id
     WHERE es.assignment_id = $1
     ORDER BY g.name NULLS LAST, g.id, u.name`,
    [assignmentId]
  );
  return rows;
}
