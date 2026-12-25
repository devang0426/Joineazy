import { CircleAlert } from "lucide-react";

export default function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <p role="alert" className="flex items-start gap-1.5 text-sm text-error">
      <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}
