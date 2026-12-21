import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { prefersLessMotion } from "../utils/motion.js";

// Calls `animate` with the elements whose key is new since the last render, so that
// only what just appeared moves. Elements are found by their `data-key` attribute.
export function useAnimateAdded(container, keys, animate) {
  const previousKeys = useRef(keys);

  useGSAP(
    () => {
      const added = keys.filter((key) => !previousKeys.current.includes(key));
      previousKeys.current = keys;
      if (added.length === 0 || prefersLessMotion) return;

      animate(added.map((key) => container.current.querySelector(`[data-key="${key}"]`)));
    },
    { scope: container, dependencies: [keys.join()] }
  );
}
