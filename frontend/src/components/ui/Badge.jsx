import { CircleAlert, CircleCheck, CircleCheckBig, Clock, Hourglass } from "lucide-react";

// The statuses come from the API. Each one has its own word, colour and icon.
const statuses = {
  acknowledged: { label: "Acknowledged", icon: CircleCheck, color: "bg-success-soft text-success" },
  late: { label: "Late", icon: Clock, color: "bg-warning-soft text-warning" },
  pending: { label: "Pending", icon: Hourglass, color: "bg-info-soft text-info" },
  overdue: { label: "Overdue", icon: CircleAlert, color: "bg-error-soft text-error" },
  completed: { label: "Completed", icon: CircleCheckBig, color: "bg-success-soft text-success" },
};

// `label` replaces the word, as in "3 overdue".
export default function Badge({ status, label }) {
  const { label: word, icon: Icon, color } = statuses[status];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-sm px-2.5 py-0.5 text-sm font-semibold whitespace-nowrap ${color}`}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {label ?? word}
    </span>
  );
}
