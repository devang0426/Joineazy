import gsap from "gsap";
import { useRef } from "react";
import { removeMember } from "../../api/groups.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { useAction } from "../../hooks/useAction.js";
import { useAnimateAdded } from "../../hooks/useAnimateAdded.js";
import Button from "../ui/Button.jsx";
import Card from "../ui/Card.jsx";
import ErrorMessage from "../ui/ErrorMessage.jsx";
import AddMember from "./AddMember.jsx";

export default function GroupDetails({ group, onChange }) {
  const { user } = useAuth();
  const { run, running, error } = useAction(async (userId) => onChange(await removeMember(userId)));
  const isCreator = group.createdBy === user.id;
  const list = useRef(null);

  useAnimateAdded(
    list,
    group.members.map((member) => member.id),
    (rows) => gsap.from(rows, { x: -24, opacity: 0, duration: 0.5, ease: "power3.out" })
  );

  function handleLeave() {
    if (window.confirm(`Leave ${group.name}?`)) run(user.id);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl leading-tight font-extrabold tracking-tight break-words">{group.name}</h1>
        {!isCreator && (
          <Button variant="danger" onClick={handleLeave} disabled={running}>
            Leave group
          </Button>
        )}
      </div>

      <Card>
        <h2 className="mb-2 text-xl font-bold">Members ({group.members.length})</h2>
        <ul ref={list} className="divide-y divide-line">
          {group.members.map((member) => (
            <li key={member.id} data-key={member.id} className="flex items-center justify-between gap-4 py-3">
              <div className="min-w-0">
                <p className="font-medium break-words">
                  {member.name}
                  {member.id === group.createdBy && <span className="text-sm text-muted"> (creator)</span>}
                </p>
                <p className="truncate text-sm text-muted">
                  {member.studentId} · {member.email}
                </p>
              </div>
              {isCreator && member.id !== user.id && (
                <Button
                  variant="danger"
                  onClick={() => run(member.id)}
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

      {isCreator && <AddMember onAdded={onChange} />}
    </div>
  );
}
