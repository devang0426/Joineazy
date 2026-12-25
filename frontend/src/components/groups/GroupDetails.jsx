import gsap from "gsap";
import { Crown, Lock } from "lucide-react";
import { useRef } from "react";
import { removeMember } from "../../api/groups.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { useAction } from "../../hooks/useAction.js";
import { useAnimateAdded } from "../../hooks/useAnimateAdded.js";
import { showToast } from "../../utils/toast.js";
import Button from "../ui/Button.jsx";
import Card from "../ui/Card.jsx";
import ErrorMessage from "../ui/ErrorMessage.jsx";
import Tag from "../ui/Tag.jsx";
import AddMember from "./AddMember.jsx";

// Once a group has acknowledged something its members are fixed, so the buttons
// that change them are hidden.
export default function GroupDetails({ courseId, group, onChange }) {
  const { user } = useAuth();
  const { run, running, error } = useAction(async (member) => {
    onChange(await removeMember(courseId, member.id));
    showToast(member.id === user.id ? `You left ${group.name}` : `${member.name} removed`);
  });
  const isLeader = group.leaderId === user.id;
  const canChange = !group.hasAcknowledged;
  const list = useRef(null);

  useAnimateAdded(
    list,
    group.members.map((member) => member.id),
    (rows) => gsap.from(rows, { x: -24, opacity: 0, duration: 0.5, ease: "power3.out" })
  );

  function handleLeave() {
    if (window.confirm(`Leave ${group.name}?`)) run(group.members.find((member) => member.id === user.id));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl leading-tight font-extrabold tracking-tight break-words">{group.name}</h1>
        {!isLeader && canChange && (
          <Button variant="danger" onClick={handleLeave} disabled={running}>
            Leave group
          </Button>
        )}
      </div>

      {!canChange && (
        <p className="flex items-start gap-2 text-muted">
          <Lock className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          Members are fixed now that your group has acknowledged an assignment.
        </p>
      )}

      <Card>
        <h2 className="mb-2 text-xl font-bold">Members ({group.members.length})</h2>
        <ul ref={list} className="divide-y divide-line">
          {group.members.map((member) => (
            <li key={member.id} data-key={member.id} className="flex items-center justify-between gap-4 py-3">
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2 font-medium break-words">
                  {member.name}
                  {member.id === group.leaderId && <Tag icon={Crown}>Leader</Tag>}
                </p>
                <p className="truncate text-sm text-muted">
                  {member.studentId} · {member.email}
                </p>
              </div>
              {isLeader && canChange && member.id !== user.id && (
                <Button
                  variant="danger"
                  onClick={() => run(member)}
                  disabled={running}
                  aria-label={`Remove ${member.name}`}
                >
                  Remove
                </Button>
              )}
            </li>
          ))}
        </ul>
        <ErrorMessage message={error} />
      </Card>

      {isLeader && canChange && <AddMember courseId={courseId} onAdded={onChange} />}
    </div>
  );
}
