import * as assignments from "../queries/assignments.queries.js";
import { findCourseForProfessor } from "../queries/courses.queries.js";
import * as submissions from "../queries/submissions.queries.js";

const notFound = (res) => res.status(404).json({ error: "Assignment not found" });

// Professors see assignments in the courses they teach. Students see the ones in
// the courses they are enrolled in.
export async function getAssignment(req, res) {
  const { id } = req.params;
  const assignment = await (req.user.role === "professor"
    ? assignments.findAssignmentForProfessor(id, req.user.id)
    : submissions.findAssignmentForStudent(id, req.user.id));
  if (!assignment) return notFound(res);

  res.json(assignment);
}

export async function createAssignment(req, res) {
  const course = await findCourseForProfessor(req.body.courseId, req.user.id);
  if (!course) return res.status(403).json({ error: "You can only add assignments to your own courses" });

  const id = await assignments.createAssignment(req.body, req.user.id);
  res.status(201).json(await assignments.findAssignmentForProfessor(id, req.user.id));
}

export async function updateAssignment(req, res) {
  const assignment = await assignments.findAssignmentForProfessor(req.params.id, req.user.id);
  if (!assignment) return notFound(res);

  // Changing the type would change who the acknowledgments belong to.
  if (assignment.hasAcknowledgments && req.body.type !== assignment.type) {
    return res.status(409).json({ error: "The type cannot change once a student has acknowledged" });
  }

  await assignments.updateAssignment(assignment.id, req.body);
  res.json(await assignments.findAssignmentForProfessor(assignment.id, req.user.id));
}

export async function confirmSubmission(req, res) {
  const assignment = await submissions.findAssignmentForStudent(req.params.id, req.user.id);
  if (!assignment) return notFound(res);

  await submissions.confirmSubmission(assignment.id, req.user.id);
  res.json(await submissions.findAssignmentForStudent(assignment.id, req.user.id));
}

export async function listSubmissions(req, res) {
  const assignment = await assignments.findAssignmentForProfessor(req.params.id, req.user.id);
  if (!assignment) return notFound(res);

  res.json(await submissions.listSubmissions(assignment.id));
}
