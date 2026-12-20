const statusColors = {
  Pending: "bg-info-soft text-info",
  Overdue: "bg-error-soft text-error",
  Submitted: "bg-success-soft text-success",
  Late: "bg-warning-soft text-warning",
  Completed: "bg-success-soft text-success",
};

export default function Badge({ status }) {
  return (
    <span className={`inline-block rounded-sm px-2.5 py-0.5 text-sm font-semibold whitespace-nowrap ${statusColors[status]}`}>
      {status}
    </span>
  );
}
