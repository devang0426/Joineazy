import { Lock } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { useAction } from "../../hooks/useAction.js";
import { toInputValue } from "../../utils/dates.js";
import Button from "../ui/Button.jsx";
import Card from "../ui/Card.jsx";
import ErrorMessage from "../ui/ErrorMessage.jsx";
import Input from "../ui/Input.jsx";

const types = [
  { value: "individual", label: "Individual", hint: "Each student acknowledges for themselves" },
  { value: "group", label: "Group", hint: "The group leader acknowledges for everyone" },
];

// `assignment` is undefined when creating a new one. Its type cannot change once
// anyone has acknowledged, because that would change who the acknowledgments belong to.
export default function AssignmentForm({ assignment, cancelTo, onSave }) {
  const [type, setType] = useState(assignment?.type ?? "individual");
  const typeLocked = Boolean(assignment?.hasAcknowledgments);
  const { run, running, error } = useAction(onSave);

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.target);

    run({
      title: form.get("title"),
      description: form.get("description"),
      dueDate: new Date(form.get("dueDate")).toISOString(),
      onedriveLink: form.get("onedriveLink"),
      type,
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

        <fieldset disabled={typeLocked}>
          <legend className="mb-1 font-semibold">Submission type</legend>
          <div className="space-y-2">
            {types.map(({ value, label, hint }) => (
              <label key={value} className="flex items-start gap-2">
                <input
                  type="radio"
                  name="type"
                  className="mt-1"
                  checked={type === value}
                  onChange={() => setType(value)}
                />
                <span>
                  <span className="font-medium">{label}</span>
                  <span className="block text-sm text-muted">{hint}</span>
                </span>
              </label>
            ))}
          </div>
          {typeLocked && (
            <p className="mt-2 flex items-start gap-2 text-sm text-muted">
              <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              The type is locked because students have already acknowledged this assignment.
            </p>
          )}
        </fieldset>

        <ErrorMessage message={error} />
        <div className="flex gap-3">
          <Button type="submit" disabled={running}>
            {assignment ? "Save changes" : "Create assignment"}
          </Button>
          <Button as={Link} to={cancelTo} variant="secondary">
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}
