import { CircleCheck } from "lucide-react";
import { formatDate } from "../../utils/dates.js";
import Card from "../ui/Card.jsx";
import GroupProgress from "./GroupProgress.jsx";
import MemberList from "./MemberList.jsx";

// Cards are built from every student, so progress always counts the whole group.
// Only the members in `visible` (the chosen filter) are listed.
export default function GroupsView({ students, visible, type }) {
  const groups = [...Map.groupBy(students, (student) => student.groupId).values()];
  const visibleIds = new Set(visible.map((student) => student.id));

  return (
    <div className="grid items-start gap-4 md:grid-cols-2">
      {groups.map((members) => {
        const { groupId, groupName, acknowledgedBy, acknowledgedAt } = members[0];
        const visibleMembers = members.filter((member) => visibleIds.has(member.id));
        if (visibleMembers.length === 0) return null;

        return (
          <div key={groupId ?? "none"} data-flip-id={`group-${groupId}`}>
            <Card className="space-y-3">
              <h2 className="text-xl font-bold break-words">{groupName ?? "No group"}</h2>
              {type === "group" && groupId && acknowledgedAt && (
                <p className="flex items-start gap-2 text-sm text-muted">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  Acknowledged by {acknowledgedBy} on {formatDate(acknowledgedAt)}
                </p>
              )}
              {groupId && <GroupProgress members={members} />}
              <MemberList members={visibleMembers} />
            </Card>
          </div>
        );
      })}
    </div>
  );
}
