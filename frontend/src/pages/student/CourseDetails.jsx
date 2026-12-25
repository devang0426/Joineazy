import { Users } from "lucide-react";
import { Link, useParams } from "react-router";
import { getCourse } from "../../api/courses.js";
import AssignmentCard from "../../components/assignments/AssignmentCard.jsx";
import Breadcrumbs from "../../components/ui/Breadcrumbs.jsx";
import Button from "../../components/ui/Button.jsx";
import LoadError from "../../components/ui/LoadError.jsx";
import SkeletonCards from "../../components/ui/SkeletonCards.jsx";
import { useLoad } from "../../hooks/useLoad.js";

export default function CourseDetails() {
  const { id } = useParams();
  const { data: course, loading, error, reload } = useLoad(() => getCourse(id), [id]);

  if (loading) return <SkeletonCards count={4} className="md:grid-cols-2" />;
  if (error) return <LoadError message={error} onRetry={reload} />;

  return (
    <>
      <Breadcrumbs items={[{ label: "Courses", to: "/courses" }, { label: course.code }]} />
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="font-semibold text-muted">{course.code}</p>
          <h1 className="text-4xl leading-tight font-extrabold tracking-tight break-words">{course.title}</h1>
          <p className="text-muted">{course.professorName}</p>
        </div>
        <Button as={Link} to={`/courses/${id}/group`} variant="secondary">
          <Users className="h-5 w-5" aria-hidden="true" />
          My group
        </Button>
      </div>

      {course.assignments.length === 0 ? (
        <p className="text-muted">No assignments in this course yet. They will appear here once your professor posts one.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {course.assignments.map((assignment) => (
            <AssignmentCard key={assignment.id} assignment={assignment} />
          ))}
        </div>
      )}
    </>
  );
}
