import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { prefersLessMotion } from "../../utils/motion.js";
import Badge from "./Badge.jsx";

const isDone = (status) => status === "acknowledged" || status === "late";

// A status badge that celebrates when it turns to done while the page is open: it
// pops in and its check mark draws itself. On a fresh load it simply shows.
export default function StatusPop({ status }) {
  const badge = useRef(null);
  const previous = useRef(status);

  useGSAP(
    () => {
      const justDone = isDone(status) && !isDone(previous.current);
      previous.current = status;
      if (!justDone || prefersLessMotion) return;

      gsap.from(badge.current, { scale: 0.3, duration: 0.5, ease: "back.out(2.5)" });
      for (const shape of badge.current.querySelectorAll("svg path, svg circle")) {
        const length = shape.getTotalLength();
        gsap.fromTo(
          shape,
          { strokeDasharray: length, strokeDashoffset: length },
          { strokeDashoffset: 0, duration: 0.6, delay: 0.2, ease: "power2.out" }
        );
      }
    },
    { dependencies: [status] }
  );

  return (
    <span ref={badge} className="inline-block">
      <Badge status={status} />
    </span>
  );
}
