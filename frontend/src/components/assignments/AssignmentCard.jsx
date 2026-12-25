import { Link } from "react-router";
import { formatDate } from "../../utils/dates.js";
import Badge from "../ui/Badge.jsx";
import Card from "../ui/Card.jsx";
import TypeTag from "./TypeTag.jsx";

// The whole card is a link to the assignment.
export default function AssignmentCard({ assignment }) {
  const { id, title, type, dueDate, status } = assignment;

  return (
    <Link to={`/assignments/${id}`} className="group block">
      <Card className="flex h-full flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <h2 className="min-w-0 text-xl font-bold break-words group-hover:underline">{title}</h2>
          <Badge status={status} />
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
          <TypeTag type={type} />
          <span>Due {formatDate(dueDate)}</span>
        </div>
      </Card>
    </Link>
  );
}
