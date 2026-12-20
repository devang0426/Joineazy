import { pool, withTransaction } from "../db/pool.js";

const insertMember = `INSERT INTO group_members (group_id, user_id) VALUES ($1, $2)`;

export function createGroup(name, creatorId) {
  return withTransaction(async (client) => {
    const { rows } = await client.query(
      `INSERT INTO groups (name, created_by) VALUES ($1, $2) RETURNING id`,
      [name, creatorId]
    );
    await client.query(insertMember, [rows[0].id, creatorId]);
  });
}

// The group this student belongs to, with its members, or null.
export async function findGroupOfStudent(userId) {
  const { rows: groups } = await pool.query(
    `SELECT g.id, g.name, g.created_by AS "createdBy"
     FROM groups g
     JOIN group_members gm ON gm.group_id = g.id
     WHERE gm.user_id = $1`,
    [userId]
  );
  if (groups.length === 0) return null;

  const { rows: members } = await pool.query(
    `SELECT u.id, u.name, u.email, u.student_id AS "studentId"
     FROM group_members gm
     JOIN users u ON u.id = gm.user_id
     WHERE gm.group_id = $1
     ORDER BY gm.joined_at`,
    [groups[0].id]
  );
  return { ...groups[0], members };
}

export async function addMember(groupId, userId) {
  await pool.query(insertMember, [groupId, userId]);
}

export async function removeMember(groupId, userId) {
  await pool.query(`DELETE FROM group_members WHERE group_id = $1 AND user_id = $2`, [groupId, userId]);
}

export async function listGroups() {
  const { rows } = await pool.query(
    `SELECT g.id, g.name, COUNT(gm.user_id)::int AS "memberCount"
     FROM groups g
     JOIN group_members gm ON gm.group_id = g.id
     GROUP BY g.id
     ORDER BY g.name`
  );
  return rows;
}
