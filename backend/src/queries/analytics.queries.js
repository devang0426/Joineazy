import { pool } from "../db/pool.js";

// Every query takes the professor ($1) and an optional course ($2). Without a
// course, it covers all the professor's courses.
const myCourses = `SELECT id FROM courses WHERE professor_id = $1 AND ($2::int IS NULL OR id = $2)`;

// COUNT(acknowledged_at) skips empty values, so it counts only real acknowledgments.

export async function getTotals(professorId, courseId) {
  const { rows } = await pool.query(
    `SELECT (SELECT COUNT(*) FROM (${myCourses}) c)::int AS courses,
            (SELECT COUNT(DISTINCT student_id) FROM enrollments WHERE course_id IN (${myCourses}))::int AS students,
            (SELECT COUNT(*) FROM groups WHERE course_id IN (${myCourses}))::int AS groups,
            (SELECT COUNT(*) FROM assignments WHERE course_id IN (${myCourses}))::int AS assignments,
            COUNT(*)::int AS expected,
            COUNT(acknowledged_at)::int AS acknowledged
     FROM expected_submissions
     WHERE course_id IN (${myCourses})`,
    [professorId, courseId]
  );
  return rows[0];
}

export async function getCompletionByAssignment(professorId, courseId) {
  const { rows } = await pool.query(
    `SELECT a.id, c.code || ' · ' || a.title AS name,
            COUNT(es.user_id)::int AS expected, COUNT(es.acknowledged_at)::int AS acknowledged
     FROM assignments a
     JOIN courses c ON c.id = a.course_id
     LEFT JOIN expected_submissions es ON es.assignment_id = a.id
     WHERE a.course_id IN (${myCourses})
     GROUP BY a.id, c.code
     ORDER BY a.due_date, a.id`,
    [professorId, courseId]
  );
  return rows;
}

// Lowest completion first, so groups that need attention are at the top.
export async function getCompletionByGroup(professorId, courseId) {
  const { rows } = await pool.query(
    `SELECT g.id, c.code || ' · ' || g.name AS name,
            COUNT(es.user_id)::int AS expected, COUNT(es.acknowledged_at)::int AS acknowledged
     FROM groups g
     JOIN courses c ON c.id = g.course_id
     LEFT JOIN expected_submissions es ON es.group_id = g.id
     WHERE g.course_id IN (${myCourses})
     GROUP BY g.id, c.code
     ORDER BY COUNT(es.acknowledged_at)::float / NULLIF(COUNT(es.user_id), 0) NULLS LAST, name`,
    [professorId, courseId]
  );
  return rows;
}
