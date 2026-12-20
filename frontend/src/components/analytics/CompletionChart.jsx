import Card from "../ui/Card.jsx";
import ProgressBar from "../ui/ProgressBar.jsx";

// A horizontal bar chart with one bar per assignment or group.
export default function CompletionChart({ title, description, rows, emptyMessage }) {
  return (
    <Card>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mb-4 text-sm text-muted">{description}</p>
      {rows.length === 0 && <p className="text-muted">{emptyMessage}</p>}
      <div className="space-y-4">
        {rows.map((row) => (
          <ProgressBar key={row.id} label={row.name} value={row.confirmed} total={row.expected} />
        ))}
      </div>
    </Card>
  );
}
