import { Check } from "lucide-react";
import { Link } from "react-router";
import Card from "../ui/Card.jsx";
import ProgressBar from "../ui/ProgressBar.jsx";
import Tag from "../ui/Tag.jsx";

// The whole card is a link to the course.
export default function CourseCard({ course }) {
  const { id, code, title, professorName, assignmentCount, acknowledgedCount } = course;
  const toDo = assignmentCount - acknowledgedCount;

  return (
    <Link to={`/courses/${id}`} className="group block">
      <Card className="flex h-full flex-col gap-4">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-semibold text-muted">{code}</span>
            {assignmentCount > 0 && (toDo === 0 ? <Tag icon={Check}>All done</Tag> : <Tag>{toDo} to do</Tag>)}
          </div>
          <h2 className="text-xl font-bold break-words group-hover:underline">{title}</h2>
          <p className="text-sm text-muted">{professorName}</p>
        </div>
        <div className="mt-auto">
          <ProgressBar label="Acknowledged" value={acknowledgedCount} total={assignmentCount} />
        </div>
      </Card>
    </Link>
  );
}
