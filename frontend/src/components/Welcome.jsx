import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { prefersLessMotion } from "../utils/motion.js";
import Logo from "./Logo.jsx";

// Shown for under a second after logging in, then the home page opens.
export default function Welcome({ message }) {
  const container = useRef(null);

  useGSAP(
    () => {
      if (prefersLessMotion) return;
      gsap.from(".welcome-line", { y: 24, opacity: 0, duration: 0.4, stagger: 0.1, ease: "power3.out" });
    },
    { scope: container }
  );

  return (
    <div
      ref={container}
      role="status"
      className="flex min-h-svh flex-col items-center justify-center gap-6 bg-accent px-5 text-center text-chalk"
    >
      <div className="welcome-line">
        <Logo />
      </div>
      <p className="welcome-line text-4xl font-extrabold tracking-tight md:text-6xl">{message}</p>
    </div>
  );
}
