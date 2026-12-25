import { UNIQUE_VIOLATION } from "../db/pool.js";
import { findCourseForProfessor, findCourseForStudent } from "../queries/courses.queries.js";
import * as groups from "../queries/groups.queries.js";
import { findStudentByEmailOrId } from "../queries/users.queries.js";

const courseNotFound = (res) => res.status(404).json({ error: "Course not found" });
const lockedMessage = "Your group has already acknowledged an assignment, so its members cannot change";

export async function listGroups(req, res) {
  const course = await findCourseForProfessor(req.params.courseId, req.user.id);
  if (!course) return courseNotFound(res);

  res.json(await groups.listGroups(course.id));
}

export async function getMyGroup(req, res) {
  const course = await findCourseForStudent(req.params.courseId, req.user.id);
  if (!course) return courseNotFound(res);

  res.json(await groups.findGroupOfStudent(course.id, req.user.id));
}

export async function createGroup(req, res) {
  const course = await findCourseForStudent(req.params.courseId, req.user.id);
  if (!course) return courseNotFound(res);

  try {
    await groups.createGroup(course.id, req.body.name, req.user.id);
  } catch (err) {
    if (err.code !== UNIQUE_VIOLATION) throw err;
    return res.status(409).json({ error: "You are already in a group in this course" });
  }
  res.status(201).json(await groups.findGroupOfStudent(course.id, req.user.id));
}

export async function addMember(req, res) {
  const course = await findCourseForStudent(req.params.courseId, req.user.id);
  if (!course) return courseNotFound(res);

  const group = await groups.findGroupOfStudent(course.id, req.user.id);
  if (!group) return res.status(404).json({ error: "Create a group first" });
  if (group.leaderId !== req.user.id) {
    return res.status(403).json({ error: "Only the group leader can add members" });
  }
  if (group.hasAcknowledged) return res.status(409).json({ error: lockedMessage });

  const student = await findStudentByEmailOrId(req.body.emailOrId);
  if (!student) return res.status(404).json({ error: "No student is registered with that email or ID" });
  if (!(await findCourseForStudent(course.id, student.id))) {
    return res.status(404).json({ error: `${student.name} is not enrolled in this course` });
  }

  try {
    await groups.addMember(course.id, group.id, student.id);
  } catch (err) {
    if (err.code !== UNIQUE_VIOLATION) throw err;
    return res.status(409).json({ error: `${student.name} is already in a group in this course` });
  }
  res.status(201).json(await groups.findGroupOfStudent(course.id, req.user.id));
}

// The leader removes someone else, or a member removes themselves to leave.
export async function removeMember(req, res) {
  const course = await findCourseForStudent(req.params.courseId, req.user.id);
  if (!course) return courseNotFound(res);

  const group = await groups.findGroupOfStudent(course.id, req.user.id);
  const member = group?.members.find(({ id }) => id === Number(req.params.userId));
  if (!member) return res.status(404).json({ error: "This student is not in your group" });

  if (req.user.id !== group.leaderId && req.user.id !== member.id) {
    return res.status(403).json({ error: "Only the group leader can remove members" });
  }
  if (member.id === group.leaderId) {
    return res.status(403).json({ error: "The group leader cannot leave the group" });
  }
  if (group.hasAcknowledged) return res.status(409).json({ error: lockedMessage });

  await groups.removeMember(course.id, member.id);
  res.json(await groups.findGroupOfStudent(course.id, req.user.id));
}
