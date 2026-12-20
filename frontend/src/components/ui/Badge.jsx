const statusColors = {
  Pending: "bg-accent-soft text-accent-dark",
  Overdue: "bg-error-soft text-error",
  Submitted: "bg-success-soft text-success",
  Late: "bg-warning-soft text-warning",
  Completed: "bg-success-soft text-success",
};

export default function Badge({ status }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-sm font-medium ${statusColors[status]}`}>
      {status}
    </span>
  );
}
