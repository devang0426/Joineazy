import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { prefersLessMotion } from "../../utils/motion.js";
import { formations } from "./formations.js";

gsap.registerPlugin(useGSAP);

const UNIT = 100;
const VIEW = 660;
const PUSH_RADIUS = 170;

// Same order as in formations.js. The name is shown in the "members" formation.
const students = [
  { shape: "triangle", color: "fill-tomato", name: "Asha" },
  { shape: "triangle", color: "fill-sky", name: "Rohan" },
  { shape: "triangle", color: "fill-pink", name: "Neha" },
  { shape: "triangle", color: "fill-marigold", name: "Devang" },
  { shape: "square", color: "fill-chalk", name: "Isha" },
  { shape: "square", color: "fill-pink", name: "Arjun" },
  { shape: "square", color: "fill-sky", name: "Zoya" },
  { shape: "square", color: "fill-tomato", name: "Riya" },
  { shape: "circle", color: "fill-marigold", name: "You" },
];

const shapes = {
  triangle: <path d="M50 -50V50H-50Z" />,
  square: <path d="M-50 -50H50V50H-50Z" />,
  circle: <circle r="50" />,
};

const place = ({ size, blocks }) => ({
  x: (i) => blocks[i][0] * UNIT * size,
  y: (i) => blocks[i][1] * UNIT * size,
  rotation: (i) => blocks[i][2],
  scale: size,
});

// Draws the nine blocks and moves them whenever `formation` changes.
export default function BlockStage({ formation, className = "" }) {
  const stage = useRef(null);

  // Start scattered, so the blocks visibly come together when the page opens.
  useGSAP(() => gsap.set(".block", { ...place(formations.scattered), transformOrigin: "50% 50%" }), {
    scope: stage,
  });

  useGSAP(
    () => {
      gsap.to(".block", {
        ...place(formations[formation]),
        duration: prefersLessMotion ? 0 : 0.9,
        ease: "back.out(1.3)",
        stagger: prefersLessMotion ? 0 : { each: 0.04, from: "random" },
        overwrite: "auto",
      });
      gsap.to(".name", { opacity: formation === "members" ? 1 : 0, duration: 0.3, overwrite: "auto" });
    },
    { scope: stage, dependencies: [formation] }
  );

  // Blocks near the pointer slide away from it. The inner group moves, so this never
  // disturbs the formation, which moves the outer one.
  function pushBlocks(event) {
    if (prefersLessMotion) return;

    const box = stage.current.getBoundingClientRect();
    const scale = VIEW / Math.min(box.width, box.height);
    const pointerX = (event.clientX - box.left - box.width / 2) * scale;
    const pointerY = (event.clientY - box.top - box.height / 2) * scale;

    const { size, blocks } = formations[formation];
    blocks.forEach(([column, row, rotation], i) => {
      const awayX = column * UNIT * size - pointerX;
      const awayY = row * UNIT * size - pointerY;
      const distance = Math.hypot(awayX, awayY) || 1;
      const strength = Math.max(0, 1 - distance / PUSH_RADIUS) * 45;

      // The inner group is rotated along with its block, so turn the push back.
      const angle = (-rotation * Math.PI) / 180;
      const pushX = (awayX / distance) * strength;
      const pushY = (awayY / distance) * strength;
      gsap.to(stage.current.querySelectorAll(".nudge")[i], {
        x: pushX * Math.cos(angle) - pushY * Math.sin(angle),
        y: pushX * Math.sin(angle) + pushY * Math.cos(angle),
        duration: 0.3,
        overwrite: "auto",
      });
    });
  }

  function releaseBlocks() {
    gsap.to(stage.current.querySelectorAll(".nudge"), {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.5)",
      overwrite: "auto",
    });
  }

  return (
    <svg
      ref={stage}
      viewBox={`${-VIEW / 2} ${-VIEW / 2} ${VIEW} ${VIEW}`}
      aria-hidden="true"
      onPointerMove={pushBlocks}
      onPointerLeave={releaseBlocks}
      className={`overflow-visible ${className}`}
    >
      {formations.members.blocks.map(([column, row], i) => (
        <text
          key={students[i].name}
          x={column * UNIT}
          y={row * UNIT + 88}
          textAnchor="middle"
          className="name fill-chalk text-[28px] font-semibold opacity-0"
        >
          {students[i].name}
        </text>
      ))}
      {students.map(({ shape, color, name }) => (
        <g key={name} className="block">
          <g className={`nudge ${color}`}>{shapes[shape]}</g>
        </g>
      ))}
    </svg>
  );
}
