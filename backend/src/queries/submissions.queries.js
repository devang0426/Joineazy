import { pool } from "../db/pool.js";

// Assignments this student ($1) may see: those for everyone, or for their group.
// "members" is the student's whole group with each person's confirmation time.
const selectForStudent = `
  SELECT a.id, a.title, a.description, a.due_date AS "dueDate",
         a.onedrive_link AS "onedriveLink", mine.confirmed_at AS "confirmedAt",
         (
           SELECT COALESCE(
             json_agg(json_build_object('id', u.id, 'name', u.name, 'confirmedAt', s.confirmed_at) ORDER BY u.name),
             '[]'
           )
           FROM group_members gm
           JOIN users u ON u.id = gm.user_id
           LEFT JOIN submissions s ON s.user_id = u.id AND s.assignment_id = a.id
           WHERE gm.group_id = my_group.group_id
         ) AS members
  FROM assignments a
  LEFT JOIN group_members my_group ON my_group.user_id = $1
  LEFT JOIN submissions mine ON mine.user_id = $1 AND mine.assignment_id = a.id
  WHERE (
    a.assigned_to = 'all'
    OR EXISTS (
      SELECT 1 FROM assignment_groups ag
      WHERE ag.assignment_id = a.id AND ag.group_id = my_group.group_id
    )
  )`;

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
