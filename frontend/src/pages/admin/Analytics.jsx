import { getAnalytics } from "../../api/analytics.js";
import CompletionChart from "../../components/analytics/CompletionChart.jsx";
import StatCard from "../../components/analytics/StatCard.jsx";
import ErrorMessage from "../../components/ui/ErrorMessage.jsx";
import { useLoad } from "../../hooks/useLoad.js";

export default function Analytics() {
  const { data, loading, error } = useLoad(getAnalytics);

  if (loading) return <p className="text-muted">Loading...</p>;
  if (error) return <ErrorMessage message={error} />;

  const { totals, byAssignment, byGroup } = data;
  const completion = totals.expected === 0 ? "No data" : Math.round((totals.confirmed / totals.expected) * 100);

  return (
    <div className="space-y-6">
      <h1 className="text-4xl leading-tight font-extrabold tracking-tight">Analytics</h1>

      <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Overall completion" value={completion} suffix="%" />
        <StatCard label="Assignments" value={totals.assignments} />
        <StatCard label="Groups" value={totals.groups} />
        <StatCard label="Students" value={totals.students} />
      </dl>

      <div className="grid items-start gap-6 md:grid-cols-2">
        <CompletionChart
          title="By assignment"
          description="Students who confirmed, earliest due date first"
          rows={byAssignment}
          emptyMessage="No assignments yet."
        />
        <CompletionChart
          title="By group"
          description="Confirmations across all assignments, lowest first"
          rows={byGroup}
          emptyMessage="No groups yet."
        />
      </div>
    </div>
  );
}
