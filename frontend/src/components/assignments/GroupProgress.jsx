import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { useAnimateAdded } from "../../hooks/useAnimateAdded.js";
import { prefersLessMotion } from "../../utils/motion.js";
import Badge from "../ui/Badge.jsx";

const blockColors = ["bg-tomato", "bg-sky", "bg-pink", "bg-marigold"];
const GAP = 6;

// One block per member. A block fills in when that member has acknowledged, or when
// the leader has acknowledged group work for everyone.
export default function GroupProgress({ members }) {
  const container = useRef(null);
  const acknowledgedIds = members.filter((member) => member.acknowledgedAt).map((member) => member.id);
  const complete = members.length > 0 && acknowledgedIds.length === members.length;
  const wasComplete = useRef(complete);

  // A member who just acknowledged drops their block into place.
  useAnimateAdded(container, acknowledgedIds, (blocks) =>
    gsap.from(blocks, { scale: 0, rotation: -90, duration: 0.5, ease: "back.out(2)" })
  );

  // When the last member is done, the blocks close up into one piece and jump once.
  useGSAP(
    () => {
      if (complete && !wasComplete.current && !prefersLessMotion) {
        gsap.from(".member-block", { x: (i) => i * GAP, duration: 0.4, delay: 0.3, ease: "power3.inOut" });
        gsap.to(".member-block", { y: -10, duration: 0.15, delay: 0.65, stagger: 0.05, yoyo: true, repeat: 1 });
        gsap.from(".completed", { scale: 0, duration: 0.4, delay: 0.8, ease: "back.out(2.5)" });
      }
      wasComplete.current = complete;
    },
    { scope: container, dependencies: [complete] }
  );

  // A student without a group has no group progress to show.
  if (members.length === 0) return null;

  return (
    <div ref={container} className="space-y-2">
      <div className="flex justify-between gap-4 font-medium">
        <span>Group progress</span>
        <span className="text-muted">
          {acknowledgedIds.length} of {members.length}
        </span>
      </div>
      <div
        role="img"
        aria-label={`${acknowledgedIds.length} of ${members.length} members acknowledged`}
        className="flex flex-wrap items-center"
        style={{ gap: complete ? 0 : GAP }}
      >
        {members.map((member, i) => (
          <span
            key={member.id}
            data-key={member.id}
            title={member.name}
            className={`member-block h-7 w-7 ${
              member.acknowledgedAt ? blockColors[i % blockColors.length] : "border-2 border-line"
            }`}
          />
        ))}
      </div>
      {complete && (
        <span className="completed inline-block">
          <Badge status="completed" />
        </span>
      )}
    </div>
  );
}
