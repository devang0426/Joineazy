import { getCompletionByAssignment, getCompletionByGroup, getTotals } from "../queries/analytics.queries.js";
import { findCourseForProfessor } from "../queries/courses.queries.js";

// `?courseId=` narrows everything to one of the professor's courses.
export async function getAnalytics(req, res) {
  const professorId = req.user.id;
  const courseId = req.query.courseId ? Number(req.query.courseId) : null;
  if (courseId !== null && !(await findCourseForProfessor(courseId, professorId))) {
    return res.status(404).json({ error: "Course not found" });
  }

  const [totals, byAssignment, byGroup] = await Promise.all([
    getTotals(professorId, courseId),
    getCompletionByAssignment(professorId, courseId),
    getCompletionByGroup(professorId, courseId),
  ]);
  res.json({ totals, byAssignment, byGroup });
}
