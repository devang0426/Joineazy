import { pool, withTransaction } from "../db/pool.js";

const insertMember = `INSERT INTO group_members (course_id, user_id, group_id) VALUES ($1, $2, $3)`;

// Each group comes with its leader, its members (leader first), and whether it has
// acknowledged anything yet. Once it has, its members are fixed.
const selectGroups = `
  SELECT g.id, g.name, g.leader_id AS "leaderId", leader.name AS "leaderName",
         EXISTS (SELECT 1 FROM submissions s WHERE s.group_id = g.id) AS "hasAcknowledged",
         (
           SELECT json_agg(
             json_build_object('id', u.id, 'name', u.name, 'email', u.email, 'studentId', u.student_id)
             ORDER BY u.id <> g.leader_id, gm.joined_at
           )
           FROM group_members gm
           JOIN users u ON u.id = gm.user_id
           WHERE gm.group_id = g.id
         ) AS members
  FROM groups g
  JOIN users leader ON leader.id = g.leader_id`;

// The leader is also a member. The group and all its members are saved together,
// so a failure leaves no half-made group behind.
export function createGroup(courseId, name, leaderId, otherMemberIds = []) {
  return withTransaction(async (client) => {
    const { rows } = await client.query(
      `INSERT INTO groups (course_id, name, leader_id) VALUES ($1, $2, $3) RETURNING id`,
      [courseId, name, leaderId]
    );
    for (const userId of [leaderId, ...otherMemberIds]) {
      await client.query(insertMember, [courseId, userId, rows[0].id]);
    }
  });
}

// This student's group in this course, or null.
export async function findGroupOfStudent(courseId, userId) {
  const { rows } = await pool.query(
    `${selectGroups}
     JOIN group_members mine ON mine.group_id = g.id
     WHERE mine.course_id = $1 AND mine.user_id = $2`,
    [courseId, userId]
  );
  return rows[0] ?? null;
}

export async function listGroups(courseId) {
  const { rows } = await pool.query(`${selectGroups} WHERE g.course_id = $1 ORDER BY g.name`, [courseId]);
  return rows;
}

export async function addMember(courseId, groupId, userId) {
  await pool.query(insertMember, [courseId, userId, groupId]);
}

export async function removeMember(courseId, userId) {
  await pool.query(`DELETE FROM group_members WHERE course_id = $1 AND user_id = $2`, [courseId, userId]);
}
