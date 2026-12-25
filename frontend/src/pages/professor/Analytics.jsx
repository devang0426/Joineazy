import { useState } from "react";
import { getAnalytics } from "../../api/analytics.js";
import { listCourses } from "../../api/courses.js";
import CompletionChart from "../../components/analytics/CompletionChart.jsx";
import StatCard from "../../components/analytics/StatCard.jsx";
import ButtonGroup from "../../components/ui/ButtonGroup.jsx";
import LoadError from "../../components/ui/LoadError.jsx";
import SkeletonCards from "../../components/ui/SkeletonCards.jsx";
import { useLoad } from "../../hooks/useLoad.js";

// Covers all the professor's courses, or one chosen course.
export default function Analytics() {
  const [courseId, setCourseId] = useState("all");
  const courses = useLoad(listCourses);
  const analytics = useLoad(() => getAnalytics(courseId === "all" ? null : courseId), [courseId]);

  const error = courses.error || analytics.error;
  if (error) return <LoadError message={error} onRetry={courses.error ? courses.reload : analytics.reload} />;
  // While another course loads, the previous numbers stay on screen.
  if (!courses.data || !analytics.data) return <SkeletonCards count={4} className="md:grid-cols-2" />;

  const { totals, byAssignment, byGroup } = analytics.data;
  const completion = totals.expected === 0 ? "No data" : Math.round((totals.acknowledged / totals.expected) * 100);
  const courseOptions = [
    { value: "all", label: "All courses" },
    ...courses.data.map((course) => ({ value: String(course.id), label: course.code })),
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-4xl leading-tight font-extrabold tracking-tight">Analytics</h1>
      <ButtonGroup label="Course" options={courseOptions} value={courseId} onChange={setCourseId} />

      <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Overall acknowledged" value={completion} suffix="%" />
        <StatCard label="Assignments" value={totals.assignments} />
        <StatCard label="Groups" value={totals.groups} />
        <StatCard label="Students" value={totals.students} />
      </dl>

      <div className="grid items-start gap-6 md:grid-cols-2">
        <CompletionChart
          title="By assignment"
          description="Students who acknowledged, earliest due date first"
          rows={byAssignment}
          emptyMessage="No assignments yet."
        />
        <CompletionChart
          title="By group"
          description="Acknowledgments across all assignments, lowest first"
          rows={byGroup}
          emptyMessage="No groups yet."
        />
      </div>
    </div>
  );
}
