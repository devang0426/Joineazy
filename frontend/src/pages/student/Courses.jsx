import { listCourses } from "../../api/courses.js";
import CourseCard from "../../components/courses/CourseCard.jsx";
import LoadError from "../../components/ui/LoadError.jsx";
import SkeletonCards from "../../components/ui/SkeletonCards.jsx";
import { useLoad } from "../../hooks/useLoad.js";

const grid = "md:grid-cols-2 lg:grid-cols-3";

function CourseList({ courses }) {
  if (courses.length === 0) {
    return <p className="text-muted">You are not enrolled in any courses yet. Ask your professor to add you.</p>;
  }
  return (
    <div className={`grid gap-4 ${grid}`}>
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}

export default function Courses() {
  const { data: courses, loading, error, reload } = useLoad(listCourses);

  return (
    <>
      <h1 className="mb-6 text-4xl leading-tight font-extrabold tracking-tight">My courses</h1>
      {loading && <SkeletonCards className={grid} />}
      {error && <LoadError message={error} onRetry={reload} />}
      {courses && !loading && <CourseList courses={courses} />}
    </>
  );
}
