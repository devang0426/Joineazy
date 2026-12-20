import { UNIQUE_VIOLATION } from "../db/pool.js";
import * as groups from "../queries/groups.queries.js";
import { findStudentByEmailOrId } from "../queries/users.queries.js";

export async function listGroups(req, res) {
  res.json(await groups.listGroups());
}

export async function getMyGroup(req, res) {
  res.json(await groups.findGroupOfStudent(req.user.id));
}

export async function createGroup(req, res) {
  try {
    await groups.createGroup(req.body.name, req.user.id);
  } catch (err) {
    if (err.code !== UNIQUE_VIOLATION) throw err;
    return res.status(409).json({ error: "You are already in a group" });
  }
  res.status(201).json(await groups.findGroupOfStudent(req.user.id));
}

export async function addMember(req, res) {
  const group = await groups.findGroupOfStudent(req.user.id);
  if (!group) return res.status(404).json({ error: "Create a group first" });
  if (group.createdBy !== req.user.id) {
    return res.status(403).json({ error: "Only the group's creator can add members" });
  }

  const student = await findStudentByEmailOrId(req.body.emailOrId);
  if (!student) return res.status(404).json({ error: "No student is registered with that email or ID" });

  try {
    await groups.addMember(group.id, student.id);
  } catch (err) {
    if (err.code !== UNIQUE_VIOLATION) throw err;
    return res.status(409).json({ error: `${student.name} is already in a group` });
  }
  res.status(201).json(await groups.findGroupOfStudent(req.user.id));
}

// The creator removes someone else, or a member removes themselves to leave.
export async function removeMember(req, res) {
  const group = await groups.findGroupOfStudent(req.user.id);
  const member = group?.members.find(({ id }) => id === Number(req.params.userId));
  if (!member) return res.status(404).json({ error: "This student is not in your group" });

  if (member.id === group.createdBy) {
    return res.status(403).json({ error: "The group's creator cannot leave the group" });
  }
  if (req.user.id !== group.createdBy && req.user.id !== member.id) {
    return res.status(403).json({ error: "Only the group's creator can remove members" });
  }

  await groups.removeMember(group.id, member.id);
  res.json(await groups.findGroupOfStudent(req.user.id));
}
