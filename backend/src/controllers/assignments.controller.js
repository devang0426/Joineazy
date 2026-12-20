import * as assignments from "../queries/assignments.queries.js";
import * as submissions from "../queries/submissions.queries.js";

const notFound = (res) => res.status(404).json({ error: "Assignment not found" });

// Professors see every assignment. Students see only the ones given to them.
export async function listAssignments(req, res) {
  const isProfessor = req.user.role === "admin";
  res.json(await (isProfessor ? assignments.listAssignments() : submissions.listAssignmentsForStudent(req.user.id)));
}

export async function getAssignment(req, res) {
  const { id } = req.params;
  const isProfessor = req.user.role === "admin";
  const assignment = await (isProfessor
    ? assignments.findAssignment(id)
    : submissions.findAssignmentForStudent(id, req.user.id));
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

export async function confirmSubmission(req, res) {
  const assignment = await submissions.findAssignmentForStudent(req.params.id, req.user.id);
  if (!assignment) return notFound(res);

  await submissions.confirmSubmission(assignment.id, req.user.id);
  res.json(await submissions.findAssignmentForStudent(assignment.id, req.user.id));
}

export async function listSubmissions(req, res) {
  const assignment = await assignments.findAssignment(req.params.id);
  if (!assignment) return notFound(res);

  res.json(await submissions.listSubmissions(assignment.id));
}
