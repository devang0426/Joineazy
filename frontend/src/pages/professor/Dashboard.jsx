import { getAnalytics } from "../../api/analytics.js";
import { listCourses } from "../../api/courses.js";
import StatCard from "../../components/analytics/StatCard.jsx";
import TeachingCourseCard from "../../components/courses/TeachingCourseCard.jsx";
import LoadError from "../../components/ui/LoadError.jsx";
import SkeletonCards from "../../components/ui/SkeletonCards.jsx";
import { useLoad } from "../../hooks/useLoad.js";

const loadDashboard = async () => {
  const [courses, analytics] = await Promise.all([listCourses(), getAnalytics()]);
  return { courses, totals: analytics.totals };
};

export default function Dashboard() {
  const { data, loading, error, reload } = useLoad(loadDashboard);

  if (loading) return <SkeletonCards className="md:grid-cols-2 lg:grid-cols-3" />;
  if (error) return <LoadError message={error} onRetry={reload} />;

  const { courses, totals } = data;
  const rate = totals.expected === 0 ? "No data" : Math.round((totals.acknowledged / totals.expected) * 100);

  return (
    <div className="space-y-6">
      <h1 className="text-4xl leading-tight font-extrabold tracking-tight">Dashboard</h1>

      <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Courses" value={totals.courses} />
        <StatCard label="Students" value={totals.students} />
        <StatCard label="Assignments" value={totals.assignments} />
        <StatCard label="Acknowledged" value={rate} suffix="%" />
      </dl>

      <h2 className="text-2xl font-bold">Your courses</h2>
      {courses.length === 0 ? (
        <p className="text-muted">You are not teaching any courses yet.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <TeachingCourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
