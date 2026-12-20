export default function ProgressBar({ label, value, total }) {
  const percent = total === 0 ? 0 : Math.round((value / total) * 100);
  const color = percent === 100 ? "bg-success" : "bg-accent";

  return (
    <div>
      <div className="mb-1 flex justify-between gap-4 text-sm">
        <span className="min-w-0 break-words">{label}</span>
        <span className="whitespace-nowrap text-muted">{total === 0 ? "No data" : `${value} of ${total}`}</span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 overflow-hidden rounded-full bg-line"
      >
        <div className={`h-full rounded-full ${color}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
