import { pool } from "../db/pool.js";

// hasAcknowledgments tells the form whether the type can still change.
const selectAssignment = `
  SELECT a.id, a.course_id AS "courseId", c.code AS "courseCode", c.title AS "courseTitle",
         a.title, a.description, a.due_date AS "dueDate",
         a.onedrive_link AS "onedriveLink", a.type,
         EXISTS (SELECT 1 FROM submissions s WHERE s.assignment_id = a.id) AS "hasAcknowledgments"
  FROM assignments a
  JOIN courses c ON c.id = a.course_id`;

// Returns the assignment only if this professor teaches its course.
export async function findAssignmentForProfessor(id, professorId) {
  const { rows } = await pool.query(`${selectAssignment} WHERE a.id = $1 AND c.professor_id = $2`, [
    id,
    professorId,
  ]);
  return rows[0];
}

export async function createAssignment(assignment, professorId) {
  const { courseId, title, description, dueDate, onedriveLink, type } = assignment;
  const { rows } = await pool.query(
    `INSERT INTO assignments (course_id, title, description, due_date, onedrive_link, type, created_by)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id`,
    [courseId, title, description, dueDate, onedriveLink, type, professorId]
  );
  return rows[0].id;
}

// The course never changes, so it is not part of an update.
export async function updateAssignment(id, assignment) {
  const { title, description, dueDate, onedriveLink, type } = assignment;
  await pool.query(
    `UPDATE assignments
     SET title = $2, description = $3, due_date = $4, onedrive_link = $5, type = $6
     WHERE id = $1`,
    [id, title, description, dueDate, onedriveLink, type]
  );
}
