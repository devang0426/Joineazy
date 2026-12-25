import { pool } from "../db/pool.js";

// COUNT(acknowledged_at) skips empty values, so it counts only real acknowledgments.

export async function listCoursesForStudent(userId) {
  const { rows } = await pool.query(
    `SELECT c.id, c.code, c.title, p.name AS "professorName",
            COUNT(es.assignment_id)::int AS "assignmentCount",
            COUNT(es.acknowledged_at)::int AS "acknowledgedCount"
     FROM enrollments e
     JOIN courses c ON c.id = e.course_id
     JOIN users p ON p.id = c.professor_id
     LEFT JOIN expected_submissions es ON es.course_id = c.id AND es.user_id = e.student_id
     WHERE e.student_id = $1
     GROUP BY c.id, p.name
     ORDER BY c.code`,
    [userId]
  );
  return rows;
}

export async function listCoursesForProfessor(professorId) {
  const { rows } = await pool.query(
    `SELECT c.id, c.code, c.title,
            (SELECT COUNT(*) FROM enrollments e WHERE e.course_id = c.id)::int AS "studentCount",
            (SELECT COUNT(*) FROM assignments a WHERE a.course_id = c.id)::int AS "assignmentCount",
            COUNT(es.user_id)::int AS expected,
            COUNT(es.acknowledged_at)::int AS acknowledged,
            COUNT(*) FILTER (WHERE es.status = 'overdue')::int AS overdue
     FROM courses c
     LEFT JOIN expected_submissions es ON es.course_id = c.id
     WHERE c.professor_id = $1
     GROUP BY c.id
     ORDER BY c.code`,
    [professorId]
  );
  return rows;
}

const selectCourse = `
  SELECT c.id, c.code, c.title, p.name AS "professorName"
  FROM courses c
  JOIN users p ON p.id = c.professor_id`;

// Returns the course only if the student is enrolled in it.
export async function findCourseForStudent(courseId, userId) {
  const { rows } = await pool.query(
    `${selectCourse}
     JOIN enrollments e ON e.course_id = c.id
     WHERE c.id = $1 AND e.student_id = $2`,
    [courseId, userId]
  );
  return rows[0];
}

// Returns the course only if this professor teaches it.
export async function findCourseForProfessor(courseId, professorId) {
  const { rows } = await pool.query(`${selectCourse} WHERE c.id = $1 AND c.professor_id = $2`, [
    courseId,
    professorId,
  ]);
  return rows[0];
}

export async function listAssignmentsForStudent(courseId, userId) {
  const { rows } = await pool.query(
    `SELECT a.id, a.title, a.type, a.due_date AS "dueDate", es.status,
            es.acknowledged_at AS "acknowledgedAt"
     FROM expected_submissions es
     JOIN assignments a ON a.id = es.assignment_id
     WHERE es.course_id = $1 AND es.user_id = $2
     ORDER BY a.due_date, a.id`,
    [courseId, userId]
  );
  return rows;
}

export async function listAssignmentsForProfessor(courseId) {
  const { rows } = await pool.query(
    `SELECT a.id, a.title, a.type, a.due_date AS "dueDate",
            COUNT(*) FILTER (WHERE es.status = 'acknowledged')::int AS acknowledged,
            COUNT(*) FILTER (WHERE es.status = 'late')::int AS late,
            COUNT(*) FILTER (WHERE es.status = 'pending')::int AS pending,
            COUNT(*) FILTER (WHERE es.status = 'overdue')::int AS overdue
     FROM assignments a
     LEFT JOIN expected_submissions es ON es.assignment_id = a.id
     WHERE a.course_id = $1
     GROUP BY a.id
     ORDER BY a.due_date, a.id`,
    [courseId]
  );
  return rows;
}

export async function listStudents(courseId) {
  const { rows } = await pool.query(
    `SELECT u.id, u.name, u.student_id AS "studentId", g.name AS "groupName",
            (SELECT COUNT(es.acknowledged_at) FROM expected_submissions es
             WHERE es.course_id = e.course_id AND es.user_id = u.id)::int AS "acknowledgedCount"
     FROM enrollments e
     JOIN users u ON u.id = e.student_id
     LEFT JOIN group_members gm ON gm.course_id = e.course_id AND gm.user_id = u.id
     LEFT JOIN groups g ON g.id = gm.group_id
     WHERE e.course_id = $1
     ORDER BY u.name`,
    [courseId]
  );
  return rows;
}
