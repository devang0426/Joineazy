import { ExternalLink } from "lucide-react";
import { useParams } from "react-router";
import { getAssignment } from "../../api/assignments.js";
import AcknowledgePanel from "../../components/assignments/AcknowledgePanel.jsx";
import GroupProgress from "../../components/assignments/GroupProgress.jsx";
import MemberList from "../../components/assignments/MemberList.jsx";
import TypeTag from "../../components/assignments/TypeTag.jsx";
import Breadcrumbs from "../../components/ui/Breadcrumbs.jsx";
import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";
import LoadError from "../../components/ui/LoadError.jsx";
import SkeletonCards from "../../components/ui/SkeletonCards.jsx";
import StatusPop from "../../components/ui/StatusPop.jsx";
import { useLoad } from "../../hooks/useLoad.js";
import { formatDate } from "../../utils/dates.js";

export default function AssignmentDetails() {
  const { id } = useParams();
  const { data: assignment, setData: setAssignment, loading, error, reload } = useLoad(() => getAssignment(id), [id]);

  if (loading) return <SkeletonCards count={2} className="mx-auto max-w-2xl" />;
  if (error) return <LoadError message={error} onRetry={reload} />;

  const { courseId, courseCode, title, description, dueDate, onedriveLink, type, status, groupName, members } =
    assignment;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Breadcrumbs
          items={[{ label: "Courses", to: "/courses" }, { label: courseCode, to: `/courses/${courseId}` }, { label: title }]}
        />
        <div className="flex items-start justify-between gap-4">
          <h1 className="min-w-0 text-4xl leading-tight font-extrabold tracking-tight break-words">{title}</h1>
          <StatusPop status={status} />
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-3 text-muted">
          <TypeTag type={type} />
          <span>Due {formatDate(dueDate)}</span>
        </div>
      </div>

      <Card className="space-y-5">
        <p className="whitespace-pre-line break-words">{description}</p>
        <Button as="a" href={onedriveLink} target="_blank" rel="noreferrer" variant="secondary">
          <ExternalLink className="h-5 w-5" aria-hidden="true" />
          Open OneDrive
        </Button>
        <div className="border-t border-line pt-5">
          <AcknowledgePanel assignment={assignment} onAcknowledged={setAssignment} />
        </div>
      </Card>

      {members.length > 0 && (
        <Card className="space-y-3">
          <h2 className="text-xl font-bold break-words">{groupName}</h2>
          <GroupProgress members={members} />
          <MemberList members={members} celebrate />
        </Card>
      )}
    </div>
  );
}
