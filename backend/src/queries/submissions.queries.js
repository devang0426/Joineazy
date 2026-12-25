import { pool } from "../db/pool.js";

// Returns the assignment only if it is in one of this student's courses ($2), with
// the student's status, their group in that course, and every member's status.
export async function findAssignmentForStudent(assignmentId, userId) {
  const { rows } = await pool.query(
    `SELECT a.id, a.course_id AS "courseId", c.code AS "courseCode", c.title AS "courseTitle",
            a.title, a.description, a.due_date AS "dueDate",
            a.onedrive_link AS "onedriveLink", a.type,
            es.status, es.acknowledged_at AS "acknowledgedAt", ack.name AS "acknowledgedBy",
            g.id AS "groupId", g.name AS "groupName", leader.name AS "leaderName",
            COALESCE(g.leader_id = $2, false) AS "isLeader",
            (
              SELECT COALESCE(
                json_agg(
                  json_build_object('id', u.id, 'name', u.name, 'isLeader', u.id = g.leader_id,
                                    'status', m.status, 'acknowledgedAt', m.acknowledged_at)
                  ORDER BY u.id <> g.leader_id, u.name
                ),
                '[]'
              )
              FROM expected_submissions m
              JOIN users u ON u.id = m.user_id
              WHERE m.assignment_id = a.id AND m.group_id = es.group_id
            ) AS members
     FROM expected_submissions es
     JOIN assignments a ON a.id = es.assignment_id
     JOIN courses c ON c.id = a.course_id
     LEFT JOIN users ack ON ack.id = es.acknowledged_by
     LEFT JOIN groups g ON g.id = es.group_id
     LEFT JOIN users leader ON leader.id = g.leader_id
     WHERE es.assignment_id = $1 AND es.user_id = $2`,
    [assignmentId, userId]
  );
  return rows[0];
}

// Acknowledging a second time changes nothing, so the first time is kept.
export async function acknowledgeForStudent(assignmentId, userId) {
  await pool.query(
    `INSERT INTO submissions (assignment_id, user_id, acknowledged_by)
     VALUES ($1, $2, $2)
     ON CONFLICT DO NOTHING`,
    [assignmentId, userId]
  );
}

// One row for the whole group. The view shows it to every member.
export async function acknowledgeForGroup(assignmentId, groupId, leaderId) {
  await pool.query(
    `INSERT INTO submissions (assignment_id, group_id, acknowledged_by)
     VALUES ($1, $2, $3)
     ON CONFLICT DO NOTHING`,
    [assignmentId, groupId, leaderId]
  );
}

// Every student who should submit this assignment, optionally only those with one
// status. Students without a group come last.
export async function listSubmissions(assignmentId, status) {
  const { rows } = await pool.query(
    `SELECT u.id, u.name, u.student_id AS "studentId", g.id AS "groupId",
            g.name AS "groupName", COALESCE(g.leader_id = u.id, false) AS "isLeader",
            es.status, es.acknowledged_at AS "acknowledgedAt", ack.name AS "acknowledgedBy"
     FROM expected_submissions es
     JOIN users u ON u.id = es.user_id
     LEFT JOIN groups g ON g.id = es.group_id
     LEFT JOIN users ack ON ack.id = es.acknowledged_by
     WHERE es.assignment_id = $1 AND ($2::text IS NULL OR es.status = $2)
     ORDER BY g.name NULLS LAST, g.id, u.name`,
    [assignmentId, status ?? null]
  );
  return rows;
}
