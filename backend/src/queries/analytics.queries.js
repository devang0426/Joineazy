import { pool } from "../db/pool.js";

// COUNT(confirmed_at) skips empty values, so it counts only real confirmations.

export async function getTotals() {
  const { rows } = await pool.query(
    `SELECT (SELECT COUNT(*) FROM users WHERE role = 'student')::int AS students,
            (SELECT COUNT(*) FROM groups)::int AS groups,
            (SELECT COUNT(*) FROM assignments)::int AS assignments,
            COUNT(*)::int AS expected,
            COUNT(confirmed_at)::int AS confirmed
     FROM expected_submissions`
  );
  return rows[0];
}

export async function getCompletionByAssignment() {
  const { rows } = await pool.query(
    `SELECT a.id, a.title AS name, COUNT(es.user_id)::int AS expected, COUNT(es.confirmed_at)::int AS confirmed
     FROM assignments a
     LEFT JOIN expected_submissions es ON es.assignment_id = a.id
     GROUP BY a.id
     ORDER BY a.due_date, a.id`
  );
  return rows;
}

// Lowest completion first, so groups that need attention are at the top.
export async function getCompletionByGroup() {
  const { rows } = await pool.query(
    `SELECT g.id, g.name, COUNT(es.user_id)::int AS expected, COUNT(es.confirmed_at)::int AS confirmed
     FROM groups g
     LEFT JOIN expected_submissions es ON es.group_id = g.id
     GROUP BY g.id
     ORDER BY COUNT(es.confirmed_at)::float / NULLIF(COUNT(es.user_id), 0) NULLS LAST, g.name`
  );
  return rows;
}
