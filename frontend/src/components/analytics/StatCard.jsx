import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { prefersLessMotion } from "../../utils/motion.js";
import Card from "../ui/Card.jsx";

// A number counts up from zero. Text, such as "No data", is shown as it is.
export default function StatCard({ label, value, suffix = "" }) {
  const number = useRef(null);

  useGSAP(
    () => {
      if (typeof value !== "number" || prefersLessMotion) return;

      const counter = { value: 0 };
      number.current.textContent = `0${suffix}`;
      gsap.to(counter, {
        value,
        duration: 1.2,
        ease: "power2.out",
        onUpdate: () => (number.current.textContent = `${Math.round(counter.value)}${suffix}`),
      });
    },
    { dependencies: [value] }
  );

  return (
    <Card>
      <dt className="text-sm text-muted">{label}</dt>
      <dd ref={number} className="text-5xl font-extrabold tracking-tight">
        {typeof value === "number" ? `${value}${suffix}` : value}
      </dd>
    </Card>
  );
}
