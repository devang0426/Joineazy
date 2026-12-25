import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { getAssignment, listSubmissions } from "../../api/assignments.js";
import GroupsView from "../../components/assignments/GroupsView.jsx";
import StudentsView from "../../components/assignments/StudentsView.jsx";
import TypeTag from "../../components/assignments/TypeTag.jsx";
import Breadcrumbs from "../../components/ui/Breadcrumbs.jsx";
import Button from "../../components/ui/Button.jsx";
import ButtonGroup from "../../components/ui/ButtonGroup.jsx";
import Card from "../../components/ui/Card.jsx";
import ErrorMessage from "../../components/ui/ErrorMessage.jsx";
import LoadError from "../../components/ui/LoadError.jsx";
import ProgressBar from "../../components/ui/ProgressBar.jsx";
import SkeletonCards from "../../components/ui/SkeletonCards.jsx";
import StatusBar from "../../components/ui/StatusBar.jsx";
import { useAction } from "../../hooks/useAction.js";
import { useLoad } from "../../hooks/useLoad.js";
import { formatDate } from "../../utils/dates.js";
import { prefersLessMotion } from "../../utils/motion.js";

gsap.registerPlugin(useGSAP, Flip);

const statuses = ["acknowledged", "late", "pending", "overdue"];
const statusLabels = { acknowledged: "Acknowledged", late: "Late", pending: "Pending", overdue: "Overdue" };

export default function AssignmentTracking() {
  const { id } = useParams();
  const { data, loading, error, reload } = useLoad(
    async () => {
      const [assignment, students] = await Promise.all([getAssignment(id), listSubmissions(id)]);
      return { assignment, students };
    },
    [id]
  );
  const [view, setView] = useState("Groups");
  const [filter, setFilter] = useState("all");
  // The students the API returned for the chosen status. null means everyone.
  const [filtered, setFiltered] = useState(null);
  const latestFilter = useRef("all");
  const results = useRef(null);
  const layoutBefore = useRef(null);

  // Remember where everything was, then let React redraw. The effect below glides
  // each card or row from its old place to its new one, and fades in new ones.
  const rememberLayout = () => (layoutBefore.current = Flip.getState("[data-flip-id]"));

  // The filter is applied by the API. If the professor clicks again before an
  // answer arrives, only the latest choice is shown.
  const { run: chooseFilter, running: filtering, error: filterError } = useAction(async (status) => {
    latestFilter.current = status;
    setFilter(status);
    const students = status === "all" ? null : await listSubmissions(id, status);
    if (latestFilter.current !== status) return;
    rememberLayout();
    setFiltered(students);
  });

  useGSAP(
    () => {
      if (!layoutBefore.current || prefersLessMotion) return;
      Flip.from(layoutBefore.current, {
        targets: "[data-flip-id]",
        duration: 0.5,
        ease: "power2.inOut",
        onEnter: (added) => gsap.from(added, { opacity: 0, y: 16, duration: 0.4 }),
      });
      layoutBefore.current = null;
    },
    { scope: results, dependencies: [view, filtered] }
  );

  if (loading) return <SkeletonCards count={3} className="md:grid-cols-2" />;
  if (error) return <LoadError message={error} onRetry={reload} />;

  const { assignment, students } = data;
  const visible = filtered ?? students;
  const counts = Object.fromEntries(
    statuses.map((status) => [status, students.filter((student) => student.status === status).length])
  );
  const filterOptions = [
    { value: "all", label: `All (${students.length})` },
    ...statuses.map((status) => ({ value: status, label: `${statusLabels[status]} (${counts[status]})` })),
  ];

  return (
    <div className="space-y-6">
      <div>
        <Breadcrumbs
          items={[
            { label: "Dashboard", to: "/professor" },
            { label: assignment.courseCode, to: `/professor/courses/${assignment.courseId}` },
            { label: assignment.title },
          ]}
        />
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-4xl leading-tight font-extrabold tracking-tight break-words">{assignment.title}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-muted">
              <TypeTag type={assignment.type} />
              <span>Due {formatDate(assignment.dueDate)}</span>
            </div>
          </div>
          <Button as={Link} to={`/professor/assignments/${id}/edit`} variant="secondary">
            Edit
          </Button>
        </div>
      </div>

      <Card className="space-y-5">
        <p className="whitespace-pre-line break-words">{assignment.description}</p>
        <ProgressBar
          label="Students acknowledged"
          value={counts.acknowledged + counts.late}
          total={students.length}
        />
        <StatusBar counts={counts} />
      </Card>

      <div className="flex flex-wrap gap-3">
        <ButtonGroup
          label="View"
          options={["Groups", "Students"]}
          value={view}
          onChange={(next) => {
            rememberLayout();
            setView(next);
          }}
        />
        <ButtonGroup label="Filter by status" options={filterOptions} value={filter} onChange={chooseFilter} />
      </div>
      <ErrorMessage message={filterError} />

      {/* Faded while the API answers for a new filter */}
      <div ref={results} aria-busy={filtering} className={filtering ? "opacity-60" : ""}>
        {visible.length === 0 ? (
          <p className="text-muted">No students to show here.</p>
        ) : view === "Groups" ? (
          <GroupsView students={students} visible={visible} type={assignment.type} />
        ) : (
          <StudentsView students={visible} type={assignment.type} />
        )}
      </div>
    </div>
  );
}
