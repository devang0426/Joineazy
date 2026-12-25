import { Crown, Lock } from "lucide-react";
import Card from "../ui/Card.jsx";
import Tag from "../ui/Tag.jsx";

export default function CourseGroupList({ groups }) {
  if (groups.length === 0) return <p className="text-muted">No groups yet. Create one, or let students start their own.</p>;

  return (
    <div className="grid items-start gap-4 md:grid-cols-2">
      {groups.map((group) => (
        <Card key={group.id} className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold break-words">{group.name}</h2>
            {group.hasAcknowledged && <Tag icon={Lock}>Members fixed</Tag>}
          </div>
          <ul className="divide-y divide-line">
            {group.members.map((member) => (
              <li key={member.id} className="flex flex-wrap items-center gap-2 py-2">
                {member.name}
                {member.id === group.leaderId && <Tag icon={Crown}>Leader</Tag>}
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
}
