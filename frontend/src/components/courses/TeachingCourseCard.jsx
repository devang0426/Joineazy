import { Link } from "react-router";
import Badge from "../ui/Badge.jsx";
import Card from "../ui/Card.jsx";
import ProgressBar from "../ui/ProgressBar.jsx";

const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

// A course as its professor sees it. The whole card is a link.
export default function TeachingCourseCard({ course }) {
  const { id, code, title, studentCount, assignmentCount, expected, acknowledged, overdue } = course;

  return (
    <Link to={`/professor/courses/${id}`} className="group block">
      <Card className="flex h-full flex-col gap-4">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-semibold text-muted">{code}</span>
            {overdue > 0 && <Badge status="overdue" label={`${overdue} overdue`} />}
          </div>
          <h2 className="text-xl font-bold break-words group-hover:underline">{title}</h2>
          <p className="text-sm text-muted">
            {plural(studentCount, "student")} · {plural(assignmentCount, "assignment")}
          </p>
        </div>
        <div className="mt-auto">
          <ProgressBar label="Acknowledged" value={acknowledged} total={expected} />
        </div>
      </Card>
    </Link>
  );
}
