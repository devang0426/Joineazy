import * as courses from "../queries/courses.queries.js";

const isProfessor = (req) => req.user.role === "professor";

export async function listCourses(req, res) {
  const list = isProfessor(req)
    ? courses.listCoursesForProfessor(req.user.id)
    : courses.listCoursesForStudent(req.user.id);
  res.json(await list);
}

// Students see their own status on each assignment. Professors see the counts,
// and the course's students.
export async function getCourse(req, res) {
  const { id } = req.params;
  const userId = req.user.id;

  const course = await (isProfessor(req)
    ? courses.findCourseForProfessor(id, userId)
    : courses.findCourseForStudent(id, userId));
  if (!course) return res.status(404).json({ error: "Course not found" });

  if (!isProfessor(req)) {
    return res.json({ ...course, assignments: await courses.listAssignmentsForStudent(id, userId) });
  }
  const [assignments, students] = await Promise.all([
    courses.listAssignmentsForProfessor(id),
    courses.listStudents(id),
  ]);
  res.json({ ...course, assignments, students });
}
