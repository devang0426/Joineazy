import gsap from "gsap";
import { Crown } from "lucide-react";
import { useRef } from "react";
import { useAnimateAdded } from "../../hooks/useAnimateAdded.js";
import Badge from "../ui/Badge.jsx";
import Tag from "../ui/Tag.jsx";

// With `celebrate`, the badges of members who just acknowledged tick in one after
// another, so a leader's acknowledgment visibly reaches the whole group.
export default function MemberList({ members, celebrate = false }) {
  const list = useRef(null);
  const doneIds = members.filter((member) => member.acknowledgedAt).map((member) => member.id);

  useAnimateAdded(list, doneIds, (rows) => {
    if (!celebrate) return;
    const badges = rows.map((row) => row.querySelector(".member-status"));
    gsap.from(badges, { scale: 0, duration: 0.4, stagger: 0.15, delay: 0.3, ease: "back.out(2.5)" });
  });

  return (
    <ul ref={list} className="divide-y divide-line">
      {members.map((member) => (
        <li key={member.id} data-key={member.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
          <span className="flex min-w-0 flex-wrap items-center gap-2 break-words">
            {member.name}
            {member.isLeader && <Tag icon={Crown}>Leader</Tag>}
          </span>
          <span className="member-status inline-block">
            <Badge status={member.status} />
          </span>
        </li>
      ))}
    </ul>
  );
}
