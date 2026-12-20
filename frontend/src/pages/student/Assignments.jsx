import { Link } from "react-router";
import { listAssignments } from "../../api/assignments.js";
import GroupProgress from "../../components/assignments/GroupProgress.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";
import ErrorMessage from "../../components/ui/ErrorMessage.jsx";
import { useLoad } from "../../hooks/useLoad.js";
import { formatDate } from "../../utils/dates.js";
import { getStatus } from "../../utils/status.js";

export default function Assignments() {
  const { data: assignments, loading, error } = useLoad(listAssignments);

  if (loading) return <p className="text-muted">Loading...</p>;
  if (error) return <ErrorMessage message={error} />;

  return (
    <>
      <h1 className="mb-6 text-4xl leading-tight font-extrabold tracking-tight">Assignments</h1>

      {assignments.length === 0 && (
        <p className="text-muted">No assignments yet. They will appear here once a professor posts one.</p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {assignments.map(({ id, title, dueDate, confirmedAt, members }) => (
          <Card key={id} className="flex flex-col gap-4">
            <div>
              <div className="flex items-start justify-between gap-3">
                <h2 className="min-w-0 text-xl font-bold break-words">{title}</h2>
                <Badge status={getStatus(confirmedAt, dueDate)} />
              </div>
              <p className="text-sm text-muted">Due {formatDate(dueDate)}</p>
            </div>
            <GroupProgress members={members} />
            <Button as={Link} to={`/assignments/${id}`} variant="secondary" className="mt-auto self-start">
              View assignment
            </Button>
          </Card>
        ))}
      </div>
    </>
  );
}
