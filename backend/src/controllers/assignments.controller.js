import * as assignments from "../queries/assignments.queries.js";

const notFound = (res) => res.status(404).json({ error: "Assignment not found" });

export async function listAssignments(req, res) {
  res.json(await assignments.listAssignments());
}

export async function getAssignment(req, res) {
  const assignment = await assignments.findAssignment(req.params.id);
  if (!assignment) return notFound(res);

  res.json(assignment);
}

export async function createAssignment(req, res) {
  const id = await assignments.createAssignment(req.body, req.user.id);
  res.status(201).json(await assignments.findAssignment(id));
}

export async function updateAssignment(req, res) {
  const assignment = await assignments.findAssignment(req.params.id);
  if (!assignment) return notFound(res);

  await assignments.updateAssignment(assignment.id, req.body);
  res.json(await assignments.findAssignment(assignment.id));
}
