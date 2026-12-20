import { pool, withTransaction } from "../db/pool.js";

// Each assignment comes with the groups it was given to (empty for "all students").
const selectAssignments = `
  SELECT a.id, a.title, a.description, a.due_date AS "dueDate",
         a.onedrive_link AS "onedriveLink", a.assigned_to AS "assignedTo",
         COALESCE(
           json_agg(json_build_object('id', g.id, 'name', g.name) ORDER BY g.name)
             FILTER (WHERE g.id IS NOT NULL),
           '[]'
         ) AS groups
  FROM assignments a
  LEFT JOIN assignment_groups ag ON ag.assignment_id = a.id
  LEFT JOIN groups g ON g.id = ag.group_id`;

export async function listAssignments() {
  const { rows } = await pool.query(`${selectAssignments} GROUP BY a.id ORDER BY a.due_date, a.id`);
  return rows;
}

export async function findAssignment(id) {
  const { rows } = await pool.query(`${selectAssignments} WHERE a.id = $1 GROUP BY a.id`, [id]);
  return rows[0];
}

const saveGroups = (client, assignmentId, groupIds) =>
  client.query(
    `INSERT INTO assignment_groups (assignment_id, group_id)
     SELECT $1, unnest($2::int[])
     ON CONFLICT DO NOTHING`,
    [assignmentId, groupIds]
  );

export function createAssignment(assignment, professorId) {
  const { title, description, dueDate, onedriveLink, assignedTo, groupIds } = assignment;

  return withTransaction(async (client) => {
    const { rows } = await client.query(
      `INSERT INTO assignments (title, description, due_date, onedrive_link, assigned_to, created_by)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id`,
      [title, description, dueDate, onedriveLink, assignedTo, professorId]
    );
    await saveGroups(client, rows[0].id, groupIds);
    return rows[0].id;
  });
}

export function updateAssignment(id, assignment) {
  const { title, description, dueDate, onedriveLink, assignedTo, groupIds } = assignment;

  return withTransaction(async (client) => {
    await client.query(
      `UPDATE assignments
       SET title = $2, description = $3, due_date = $4, onedrive_link = $5, assigned_to = $6
       WHERE id = $1`,
      [id, title, description, dueDate, onedriveLink, assignedTo]
    );
    await client.query(`DELETE FROM assignment_groups WHERE assignment_id = $1`, [id]);
    await saveGroups(client, id, groupIds);
  });
}
