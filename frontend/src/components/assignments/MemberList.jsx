import { Crown } from "lucide-react";
import Badge from "../ui/Badge.jsx";
import Tag from "../ui/Tag.jsx";

export default function MemberList({ members }) {
  return (
    <ul className="divide-y divide-line">
      {members.map((member) => (
        <li key={member.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
          <span className="flex min-w-0 flex-wrap items-center gap-2 break-words">
            {member.name}
            {member.isLeader && <Tag icon={Crown}>Leader</Tag>}
          </span>
          <Badge status={member.status} />
        </li>
      ))}
    </ul>
  );
}
