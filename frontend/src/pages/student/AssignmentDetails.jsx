import { ExternalLink } from "lucide-react";
import { useParams } from "react-router";
import { getAssignment } from "../../api/assignments.js";
import ConfirmSubmission from "../../components/assignments/ConfirmSubmission.jsx";
import GroupProgress from "../../components/assignments/GroupProgress.jsx";
import MemberList from "../../components/assignments/MemberList.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";
import ErrorMessage from "../../components/ui/ErrorMessage.jsx";
import { useLoad } from "../../hooks/useLoad.js";
import { formatDate } from "../../utils/dates.js";
import { getStatus } from "../../utils/status.js";

export default function AssignmentDetails() {
  const { id } = useParams();
  const { data: assignment, setData: setAssignment, loading, error } = useLoad(() => getAssignment(id));

  if (loading) return <p className="text-muted">Loading...</p>;
  if (error) return <ErrorMessage message={error} />;

  const { title, description, dueDate, onedriveLink, confirmedAt, members } = assignment;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <div className="flex items-start justify-between gap-4">
          <h1 className="min-w-0 text-4xl leading-tight font-extrabold tracking-tight break-words">{title}</h1>
          <Badge status={getStatus(confirmedAt, dueDate)} />
        </div>
        <p className="text-muted">Due {formatDate(dueDate)}</p>
      </div>

      <Card className="space-y-5">
        <p className="whitespace-pre-line break-words">{description}</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button as="a" href={onedriveLink} target="_blank" rel="noreferrer" variant="secondary">
            <ExternalLink className="h-5 w-5" aria-hidden="true" />
            Open OneDrive
          </Button>
          {confirmedAt ? (
            <p className="text-sm text-muted">You confirmed on {formatDate(confirmedAt)}</p>
          ) : (
            <ConfirmSubmission assignmentId={id} onConfirmed={setAssignment} />
          )}
        </div>
      </Card>

      {members.length > 0 && (
        <Card className="space-y-3">
          <GroupProgress members={members} />
          <MemberList members={members} dueDate={dueDate} />
        </Card>
      )}
    </div>
  );
}
