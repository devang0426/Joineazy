import { CircleAlert } from "lucide-react";
import { useId } from "react";

// Pass as="textarea" for longer text. `hint` sits under the field until there is an
// error. `action` is a small button inside the field, such as "Show password".
export default function Input({ as: Element = "input", label, error, hint, action, ...props }) {
  const id = useId();
  const noteId = `${id}-note`;
  const note = error || hint;

  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-semibold">
        {label}
      </label>
      <div className="relative">
        <Element
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={note ? noteId : undefined}
          className={`w-full rounded-sm border-2 bg-surface px-3 py-2.5 ${error ? "border-error" : "border-line"} ${
            action ? "pr-12" : ""
          }`}
          {...props}
        />
        {action && <div className="absolute inset-y-0 right-1 flex items-center">{action}</div>}
      </div>
      {error ? (
        <p id={noteId} className="mt-1 flex items-start gap-1.5 text-sm text-error">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : (
        hint && (
          <p id={noteId} className="mt-1 text-sm text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
