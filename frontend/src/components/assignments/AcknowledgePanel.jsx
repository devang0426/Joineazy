import { CircleCheck, Hourglass, Users } from "lucide-react";
import { Link } from "react-router";
import { formatDate } from "../../utils/dates.js";
import Acknowledge from "./Acknowledge.jsx";

function Note({ icon: Icon, children }) {
  return (
    <p className="flex items-start gap-2">
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

// What this student can do about the assignment. Individual work: acknowledge it.
// Group work: only the leader acknowledges, and it counts for every member.
export default function AcknowledgePanel({ assignment, onAcknowledged }) {
  const { id, type, courseId, acknowledgedAt, acknowledgedBy, groupId, groupName, leaderName, isLeader, members } =
    assignment;

  if (acknowledgedAt) {
    let who = "You acknowledged";
    if (type === "group") who = `${isLeader ? "You" : acknowledgedBy} acknowledged for ${groupName}`;
    return <Note icon={CircleCheck}>{`${who} on ${formatDate(acknowledgedAt)}.`}</Note>;
  }

  if (type === "individual") {
    return (
      <Acknowledge
        assignmentId={id}
        title="Acknowledge your submission"
        note="Only acknowledge once your work is in OneDrive. Your professor will see it, and it cannot be undone."
        doneMessage="Acknowledged"
        onAcknowledged={onAcknowledged}
      />
    );
  }

  if (!groupId) {
    return (
      <Note icon={Users}>
        This is group work, and you are not in a group in this course yet.{" "}
        <Link to={`/courses/${courseId}/group`} className="font-semibold text-accent underline">
          Join or create a group
        </Link>
      </Note>
    );
  }

  if (isLeader) {
    return (
      <Acknowledge
        assignmentId={id}
        title="Acknowledge for your group"
        note={`This acknowledges for all ${members.length} members of ${groupName}. Only do it once your group's work is in OneDrive. It cannot be undone.`}
        doneMessage={`Acknowledged for ${groupName}`}
        onAcknowledged={onAcknowledged}
      />
    );
  }

  return (
    <Note icon={Hourglass}>
      Waiting for {leaderName} to acknowledge. Only the group leader can acknowledge group work.
    </Note>
  );
}
