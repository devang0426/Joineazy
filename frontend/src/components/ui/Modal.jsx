import { useEffect, useId, useRef } from "react";

// The browser's <dialog> closes on Escape, traps focus and gives it back for us.
export default function Modal({ open, title, onClose, children }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    if (open) dialogRef.current.showModal();
    else dialogRef.current.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby={titleId}
      className="m-auto w-[calc(100%-2rem)] max-w-md cut-corner bg-surface p-6 pb-8 text-ink backdrop:bg-accent-dark/80"
    >
      <h2 id={titleId} className="mb-2 text-2xl leading-tight font-bold">
        {title}
      </h2>
      {children}
    </dialog>
  );
}
