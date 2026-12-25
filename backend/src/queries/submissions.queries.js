import { pool } from "../db/pool.js";

// Returns the assignment only if it is in one of this student's courses, with
// the student's own status.
export async function findAssignmentForStudent(assignmentId, userId) {
  const { rows } = await pool.query(
    `SELECT a.id, a.course_id AS "courseId", c.code AS "courseCode", c.title AS "courseTitle",
            a.title, a.description, a.due_date AS "dueDate",
            a.onedrive_link AS "onedriveLink", a.type,
            es.status, es.acknowledged_at AS "acknowledgedAt"
     FROM expected_submissions es
     JOIN assignments a ON a.id = es.assignment_id
     JOIN courses c ON c.id = a.course_id
     WHERE es.assignment_id = $1 AND es.user_id = $2`,
    [assignmentId, userId]
  );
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
