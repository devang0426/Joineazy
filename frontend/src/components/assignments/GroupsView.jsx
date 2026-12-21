import Card from "../ui/Card.jsx";
import GroupProgress from "./GroupProgress.jsx";
import MemberList from "./MemberList.jsx";

// `matchesFilter` hides members, but progress always counts the whole group.
export default function GroupsView({ students, matchesFilter, dueDate }) {
  const groups = [...Map.groupBy(students, (student) => student.groupId).values()];

  return (
    <div className="grid items-start gap-4 md:grid-cols-2">
      {groups.map((members) => {
        const { groupId, groupName } = members[0];
        const visibleMembers = members.filter(matchesFilter);
        if (visibleMembers.length === 0) return null;

        return (
          <div key={groupId ?? "none"} data-flip-id={`group-${groupId}`}>
            <Card className="space-y-3">
              <h2 className="text-xl font-bold break-words">{groupName ?? "No group"}</h2>
              {groupId && <GroupProgress members={members} />}
              <MemberList members={visibleMembers} dueDate={dueDate} />
            </Card>
          </div>
        );
      })}
    </div>
  );
}
