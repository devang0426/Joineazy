import { useNavigate, useParams } from "react-router";
import { createAssignment, getAssignment, updateAssignment } from "../../api/assignments.js";
import { getCourse } from "../../api/courses.js";
import AssignmentForm from "../../components/assignments/AssignmentForm.jsx";
import Breadcrumbs from "../../components/ui/Breadcrumbs.jsx";
import LoadError from "../../components/ui/LoadError.jsx";
import SkeletonCards from "../../components/ui/SkeletonCards.jsx";
import { useLoad } from "../../hooks/useLoad.js";
import { showToast } from "../../utils/toast.js";

// Used for both creating and editing. A new assignment has the course in its URL;
// an existing one has its own id, and names its course.
export default function EditAssignment() {
  const { id, courseId } = useParams();
  const navigate = useNavigate();
  const { data, loading, error, reload } = useLoad(() => (id ? getAssignment(id) : getCourse(courseId)), [id, courseId]);

  if (loading) return <SkeletonCards count={1} className="mx-auto max-w-2xl" />;
  if (error) return <LoadError message={error} onRetry={reload} />;

  const assignment = id ? data : undefined;
  const course = id ? { id: data.courseId, code: data.courseCode } : data;
  const coursePage = `/professor/courses/${course.id}`;

  async function save(values) {
    await (id ? updateAssignment(id, values) : createAssignment({ ...values, courseId: course.id }));
    navigate(coursePage);
    showToast(id ? "Changes saved" : "Assignment created");
  }

  const title = id ? "Edit assignment" : "New assignment";
  return (
    <div className="mx-auto max-w-2xl">
      <Breadcrumbs
        items={[{ label: "Dashboard", to: "/professor" }, { label: course.code, to: coursePage }, { label: title }]}
      />
      <h1 className="mb-6 text-4xl leading-tight font-extrabold tracking-tight">{title}</h1>
      <AssignmentForm assignment={assignment} cancelTo={coursePage} onSave={save} />
    </div>
  );
}
