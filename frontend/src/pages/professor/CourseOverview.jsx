import { Plus, Users } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router";
import { getCourse } from "../../api/courses.js";
import { listGroups } from "../../api/groups.js";
import CourseAssignmentList from "../../components/courses/CourseAssignmentList.jsx";
import CourseGroupList from "../../components/courses/CourseGroupList.jsx";
import CourseStudentTable from "../../components/courses/CourseStudentTable.jsx";
import NewGroupForm from "../../components/courses/NewGroupForm.jsx";
import Breadcrumbs from "../../components/ui/Breadcrumbs.jsx";
import Button from "../../components/ui/Button.jsx";
import ButtonGroup from "../../components/ui/ButtonGroup.jsx";
import LoadError from "../../components/ui/LoadError.jsx";
import SkeletonCards from "../../components/ui/SkeletonCards.jsx";
import { useLoad } from "../../hooks/useLoad.js";

export default function CourseOverview() {
  const { id } = useParams();
  const [tab, setTab] = useState("Assignments");
  const [creatingGroup, setCreatingGroup] = useState(false);
  async function load() {
    const [course, groups] = await Promise.all([getCourse(id), listGroups(id)]);
    return { course, groups };
  }
  const { data, setData, loading, error, reload } = useLoad(load, [id]);

  // After a new group, fetch again quietly so the Students tab shows it too.
  async function handleGroupCreated() {
    setCreatingGroup(false);
    setData(await load());
  }

  if (loading) return <SkeletonCards count={4} className="md:grid-cols-2" />;
  if (error) return <LoadError message={error} onRetry={reload} />;

  const { course, groups } = data;

  return (
    <div className="space-y-6">
      <div>
        <Breadcrumbs items={[{ label: "Dashboard", to: "/professor" }, { label: course.code }]} />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="font-semibold text-muted">{course.code}</p>
            <h1 className="text-4xl leading-tight font-extrabold tracking-tight break-words">{course.title}</h1>
          </div>
          <Button as={Link} to={`/professor/courses/${id}/assignments/new`}>
            <Plus className="h-5 w-5" aria-hidden="true" />
            New assignment
          </Button>
        </div>
      </div>

      <ButtonGroup
        label="Show"
        options={[
          { value: "Assignments", label: `Assignments (${course.assignments.length})` },
          { value: "Students", label: `Students (${course.students.length})` },
          { value: "Groups", label: `Groups (${groups.length})` },
        ]}
        value={tab}
        onChange={setTab}
      />

      {tab === "Assignments" && <CourseAssignmentList assignments={course.assignments} />}
      {tab === "Students" && (
        <CourseStudentTable students={course.students} assignmentCount={course.assignments.length} />
      )}
      {tab === "Groups" && (
        <div className="space-y-4">
          {creatingGroup ? (
            <NewGroupForm
              courseId={course.id}
              students={course.students}
              onCreated={handleGroupCreated}
              onCancel={() => setCreatingGroup(false)}
            />
          ) : (
            <Button variant="secondary" onClick={() => setCreatingGroup(true)}>
              <Users className="h-5 w-5" aria-hidden="true" />
              New group
            </Button>
          )}
          <CourseGroupList groups={groups} />
        </div>
      )}
    </div>
  );
}
