import { Link } from "react-router";
import { formatDate } from "../../utils/dates.js";
import TypeTag from "../assignments/TypeTag.jsx";
import Button from "../ui/Button.jsx";
import Card from "../ui/Card.jsx";
import StatusBar from "../ui/StatusBar.jsx";

export default function CourseAssignmentList({ assignments }) {
  if (assignments.length === 0) {
    return <p className="text-muted">No assignments yet. Create one to share it with this course.</p>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {assignments.map((assignment) => (
        <Card key={assignment.id} className="flex flex-col gap-4">
          <div>
            <h2 className="text-xl font-bold break-words">{assignment.title}</h2>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-muted">
              <TypeTag type={assignment.type} />
              <span>Due {formatDate(assignment.dueDate)}</span>
            </div>
          </div>
          <StatusBar counts={assignment} />
          <div className="mt-auto flex flex-wrap gap-3">
            <Button as={Link} to={`/professor/assignments/${assignment.id}`} variant="secondary">
              View submissions
            </Button>
            <Button as={Link} to={`/professor/assignments/${assignment.id}/edit`} variant="secondary">
              Edit
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
