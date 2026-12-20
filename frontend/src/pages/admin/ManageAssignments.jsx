import { Link } from "react-router";
import { listAssignments } from "../../api/assignments.js";
import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";
import ErrorMessage from "../../components/ui/ErrorMessage.jsx";
import { useLoad } from "../../hooks/useLoad.js";
import { formatDate } from "../../utils/dates.js";

const receivers = ({ assignedTo, groups }) =>
  assignedTo === "all" ? "All students" : groups.map((group) => group.name).join(", ");

export default function ManageAssignments() {
  const { data: assignments, loading, error } = useLoad(listAssignments);

  if (loading) return <p className="text-muted">Loading...</p>;
  if (error) return <ErrorMessage message={error} />;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl leading-tight font-extrabold tracking-tight">Assignments</h1>
        <Button as={Link} to="/admin/assignments/new">
          New assignment
        </Button>
      </div>

      {assignments.length === 0 && (
        <p className="text-muted">No assignments yet. Create one to share it with your students.</p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {assignments.map((assignment) => (
          <Card key={assignment.id} className="flex flex-col gap-3">
            <h2 className="text-xl font-bold break-words">{assignment.title}</h2>
            <p className="line-clamp-3 whitespace-pre-line break-words">{assignment.description}</p>
            <div className="text-sm text-muted">
              <p>Due {formatDate(assignment.dueDate)}</p>
              <p className="break-words">Assigned to: {receivers(assignment)}</p>
            </div>
            <div className="mt-auto flex flex-wrap gap-3 pt-2">
              <Button as={Link} to={`/admin/assignments/${assignment.id}`} variant="secondary">
                View submissions
              </Button>
              <Button as={Link} to={`/admin/assignments/${assignment.id}/edit`} variant="secondary">
                Edit
              </Button>
              <Button as="a" href={assignment.onedriveLink} target="_blank" rel="noreferrer" variant="secondary">
                Open OneDrive
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
