import gsap from "gsap";
import { CircleCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAnimateAdded } from "../../hooks/useAnimateAdded.js";

const SHOW_FOR_MS = 3500;

// Short confirmations after saving, adding, removing or acknowledging.
// Screen readers announce them through the live region.
export default function Toaster() {
  const [toasts, setToasts] = useState([]);
  const list = useRef(null);

  useEffect(() => {
    let nextId = 0;
    function add(event) {
      const id = `toast-${nextId++}`;
      setToasts((current) => [...current, { id, message: event.detail }]);
      setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), SHOW_FOR_MS);
    }
    window.addEventListener("toast", add);
    return () => window.removeEventListener("toast", add);
  }, []);

  useAnimateAdded(
    list,
    toasts.map((toast) => toast.id),
    (added) => gsap.from(added, { y: 16, opacity: 0, duration: 0.3, ease: "power3.out" })
  );

  return (
    <div
      ref={list}
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-2 px-4"
    >
      {toasts.map((toast) => (
        <p
          key={toast.id}
          data-key={toast.id}
          className="flex items-center gap-2 rounded-sm bg-accent-dark px-4 py-3 font-semibold text-chalk"
        >
          <CircleCheck className="h-5 w-5 text-marigold" aria-hidden="true" />
          {toast.message}
        </p>
      ))}
    </div>
  );
}
