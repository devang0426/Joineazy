import { useState } from "react";
import { createGroupForStudents } from "../../api/groups.js";
import { useAction } from "../../hooks/useAction.js";
import { showToast } from "../../utils/toast.js";
import Button from "../ui/Button.jsx";
import Card from "../ui/Card.jsx";
import ErrorMessage from "../ui/ErrorMessage.jsx";
import Input from "../ui/Input.jsx";

// A professor picks students who are not in a group yet, names the group and
// chooses its leader. The leader can then manage it like a group they started.
export default function NewGroupForm({ courseId, students, onCreated, onCancel }) {
  const available = students.filter((student) => !student.groupName);
  const [memberIds, setMemberIds] = useState([]);
  const [leaderId, setLeaderId] = useState(null);
  const [formError, setFormError] = useState("");

  const chosen = available.filter((student) => memberIds.includes(student.id));
  // Until the professor picks one, the first student chosen leads.
  const leader = chosen.find((student) => student.id === leaderId) ?? chosen[0];

  const { run, running, error } = useAction(async (name) => {
    const group = await createGroupForStudents(courseId, { name, leaderId: leader.id, memberIds });
    showToast(`${group.name} created, led by ${group.leaderName}`);
    onCreated();
  });

  function toggle(id) {
    setFormError("");
    setMemberIds((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!leader) return setFormError("Choose at least one student");
    run(new FormData(event.target).get("name"));
  }

  if (available.length === 0) {
    return (
      <Card className="space-y-4">
        <p>Every student in this course is already in a group.</p>
        <Button variant="secondary" onClick={onCancel}>
          Close
        </Button>
      </Card>
    );
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-5">
        <h2 className="text-xl font-bold">New group</h2>
        <Input label="Group name" name="name" maxLength={60} required />

        <fieldset>
          <legend className="mb-1 font-semibold">Members</legend>
          <p className="mb-2 text-sm text-muted">Only students who are not in a group yet are listed.</p>
          <ul className="divide-y divide-line border-y border-line">
            {available.map((student) => (
              <li key={student.id}>
                <label className="flex cursor-pointer items-center gap-3 py-2.5">
                  <input
                    type="checkbox"
                    checked={memberIds.includes(student.id)}
                    onChange={() => toggle(student.id)}
                    className="h-5 w-5 accent-accent"
                  />
                  <span>
                    {student.name}
                    <span className="ml-2 text-sm text-muted">{student.studentId}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>

        {chosen.length > 0 && (
          <fieldset>
            <legend className="mb-2 font-semibold">Leader</legend>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {chosen.map((student) => (
                <label key={student.id} className="flex cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    name="leader"
                    checked={student.id === leader.id}
                    onChange={() => setLeaderId(student.id)}
                    className="h-5 w-5 accent-accent"
                  />
                  {student.name}
                </label>
              ))}
            </div>
            <p className="mt-2 text-sm text-muted">The leader adds or removes members and acknowledges group work.</p>
          </fieldset>
        )}

        <ErrorMessage message={formError || error} />
        <div className="flex flex-wrap gap-3">
          <Button type="submit" loading={running}>
            Create group{chosen.length > 0 && ` of ${chosen.length}`}
          </Button>
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}
