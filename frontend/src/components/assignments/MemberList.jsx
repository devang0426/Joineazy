import { getStatus } from "../../utils/status.js";
import Badge from "../ui/Badge.jsx";

export default function MemberList({ members, dueDate }) {
  return (
    <ul className="divide-y divide-line">
      {members.map((member) => (
        <li key={member.id} className="flex items-center justify-between gap-4 py-2">
          <span className="min-w-0 break-words">{member.name}</span>
          <Badge status={getStatus(member.confirmedAt, dueDate)} />
        </li>
      ))}
    </ul>
  );
}
