import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { prefersLessMotion } from "../../utils/motion.js";

export default function ProgressBar({ label, value, total }) {
  const fill = useRef(null);
  const percent = total === 0 ? 0 : Math.round((value / total) * 100);
  const color = percent === 100 ? "bg-success" : "bg-accent";

  // The bar grows to its value when it appears, and again whenever the value changes.
  useGSAP(
    () => {
      gsap.to(fill.current, { width: `${percent}%`, duration: prefersLessMotion ? 0 : 0.9, ease: "power3.out" });
    },
    { dependencies: [percent] }
  );

  return (
    <div>
      <div className="mb-1 flex justify-between gap-4 font-medium">
        <span className="min-w-0 break-words">{label}</span>
        <span className="whitespace-nowrap text-muted">{total === 0 ? "No data" : `${value} of ${total}`}</span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-3 overflow-hidden bg-page"
      >
        <div ref={fill} className={`h-full w-0 ${color}`} />
      </div>
    </div>
  );
}
