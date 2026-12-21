import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { getAssignment, listSubmissions } from "../../api/assignments.js";
import GroupsView from "../../components/assignments/GroupsView.jsx";
import StudentsView from "../../components/assignments/StudentsView.jsx";
import Button from "../../components/ui/Button.jsx";
import ButtonGroup from "../../components/ui/ButtonGroup.jsx";
import Card from "../../components/ui/Card.jsx";
import ErrorMessage from "../../components/ui/ErrorMessage.jsx";
import ProgressBar from "../../components/ui/ProgressBar.jsx";
import { useLoad } from "../../hooks/useLoad.js";
import { formatDate } from "../../utils/dates.js";
import { prefersLessMotion } from "../../utils/motion.js";

gsap.registerPlugin(useGSAP, Flip);

const filters = {
  All: () => true,
  Confirmed: (student) => student.confirmedAt,
  "Not confirmed": (student) => !student.confirmedAt,
};

export default function AssignmentTracking() {
  const { id } = useParams();
  const { data, loading, error } = useLoad(() => Promise.all([getAssignment(id), listSubmissions(id)]));
  const [view, setView] = useState("Groups");
  const [filter, setFilter] = useState("All");
  const results = useRef(null);
  const layoutBefore = useRef(null);

  // Remember where everything was, then let React redraw. The effect below glides
  // each card or row from its old place to its new one, and fades in new ones.
  const remember = (change) => (value) => {
    layoutBefore.current = Flip.getState("[data-flip-id]");
    change(value);
  };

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
    { scope: results, dependencies: [view, filter] },
  );

  if (loading) return <p className="text-muted">Loading...</p>;
  if (error) return <ErrorMessage message={error} />;

  const [assignment, students] = data;
  const matchesFilter = filters[filter];
  const visibleStudents = students.filter(matchesFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-4xl leading-tight font-extrabold tracking-tight break-words">{assignment.title}</h1>
          <p className="text-muted">Due {formatDate(assignment.dueDate)}</p>
        </div>
        <Button as={Link} to={`/admin/assignments/${id}/edit`} variant="secondary">
          Edit
        </Button>
      </div>

      <Card className="space-y-5">
        <p className="whitespace-pre-line break-words">{assignment.description}</p>
        <ProgressBar
          label="Students confirmed"
          value={students.filter(filters.Confirmed).length}
          total={students.length}
        />
      </Card>

      <div className="flex flex-wrap gap-3">
        <ButtonGroup label="View" options={["Groups", "Students"]} value={view} onChange={remember(setView)} />
        <ButtonGroup label="Filter" options={Object.keys(filters)} value={filter} onChange={remember(setFilter)} />
      </div>

      <div ref={results}>
        {visibleStudents.length === 0 ? (
          <p className="text-muted">No students to show here.</p>
        ) : view === "Groups" ? (
          <GroupsView students={students} matchesFilter={matchesFilter} dueDate={assignment.dueDate} />
        ) : (
          <StudentsView students={visibleStudents} dueDate={assignment.dueDate} />
        )}
      </div>
    </div>
  );
}
