const segments = [
  { status: "acknowledged", label: "acknowledged", color: "bg-success" },
  { status: "late", label: "late", color: "bg-warning" },
  { status: "pending", label: "pending", color: "bg-info" },
  { status: "overdue", label: "overdue", color: "bg-error" },
];

// One bar split by status, with the counts written out below it, so colour is
// never the only signal. `counts` looks like { acknowledged: 2, late: 1, ... }.
export default function StatusBar({ counts }) {
  const total = segments.reduce((sum, { status }) => sum + counts[status], 0);
  const summary = segments.map(({ status, label }) => `${counts[status]} ${label}`).join(", ");

  return (
    <div>
      <div role="img" aria-label={summary} className="flex h-3 overflow-hidden bg-page">
        {total > 0 &&
          segments.map(({ status, color }) => (
            <div key={status} className={color} style={{ width: `${(counts[status] / total) * 100}%` }} />
          ))}
      </div>
      <ul aria-hidden="true" className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
        {segments.map(({ status, label, color }) => (
          <li key={status} className="flex items-center gap-1.5">
            <span className={`h-2.5 w-2.5 ${color}`} />
            {counts[status]} {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
