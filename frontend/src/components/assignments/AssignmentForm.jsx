import { useState } from "react";
import { Link } from "react-router";
import { useAction } from "../../hooks/useAction.js";
import { toInputValue } from "../../utils/dates.js";
import Button from "../ui/Button.jsx";
import Card from "../ui/Card.jsx";
import ErrorMessage from "../ui/ErrorMessage.jsx";
import Input from "../ui/Input.jsx";
import GroupPicker from "./GroupPicker.jsx";

// `assignment` is undefined when creating a new one.
export default function AssignmentForm({ assignment, groups, onSave }) {
  const [assignedTo, setAssignedTo] = useState(assignment?.assignedTo ?? "all");
  const { run, running, error } = useAction(onSave);

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.target);

    run({
      title: form.get("title"),
      description: form.get("description"),
      dueDate: new Date(form.get("dueDate")).toISOString(),
      onedriveLink: form.get("onedriveLink"),
      assignedTo,
      groupIds: form.getAll("groupIds").map(Number),
    });
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input label="Title" name="title" defaultValue={assignment?.title} maxLength={120} required />
        <Input
          as="textarea"
          label="Description"
          name="description"
          defaultValue={assignment?.description}
          rows={5}
          required
        />
        <Input
          label="Due date and time"
          name="dueDate"
          type="datetime-local"
          defaultValue={assignment && toInputValue(assignment.dueDate)}
          required
        />
        <Input
          label="OneDrive submission link"
          name="onedriveLink"
          type="url"
          placeholder="https://"
          defaultValue={assignment?.onedriveLink}
          required
        />
        <GroupPicker
          groups={groups}
          assignedTo={assignedTo}
          onAssignedToChange={setAssignedTo}
          selectedIds={assignment?.groups.map((group) => group.id)}
        />
        <ErrorMessage message={error} />
        <div className="flex gap-3">
          <Button type="submit" disabled={running}>
            {assignment ? "Save changes" : "Create assignment"}
          </Button>
          <Button as={Link} to="/admin/assignments" variant="secondary">
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}
