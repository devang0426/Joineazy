import { useParams } from "react-router";
import { getCourse } from "../../api/courses.js";
import { getMyGroup } from "../../api/groups.js";
import CreateGroup from "../../components/groups/CreateGroup.jsx";
import GroupDetails from "../../components/groups/GroupDetails.jsx";
import Breadcrumbs from "../../components/ui/Breadcrumbs.jsx";
import LoadError from "../../components/ui/LoadError.jsx";
import SkeletonCards from "../../components/ui/SkeletonCards.jsx";
import { useLoad } from "../../hooks/useLoad.js";

// The student's group in one course. The course is loaded for its name.
export default function MyGroup() {
  const { id } = useParams();
  const { data, setData, loading, error, reload } = useLoad(
    async () => {
      const [course, group] = await Promise.all([getCourse(id), getMyGroup(id)]);
      return { course, group };
    },
    [id]
  );

  if (loading) return <SkeletonCards count={2} />;
  if (error) return <LoadError message={error} onRetry={reload} />;

  const { course, group } = data;
  const setGroup = (newGroup) => setData({ course, group: newGroup });

  return (
    <>
      <Breadcrumbs
        items={[{ label: "Courses", to: "/courses" }, { label: course.code, to: `/courses/${id}` }, { label: "My group" }]}
      />
      {group ? (
        <GroupDetails courseId={course.id} group={group} onChange={setGroup} />
      ) : (
        <CreateGroup course={course} onCreated={setGroup} />
      )}
    </>
  );
}
