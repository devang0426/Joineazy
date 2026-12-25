import { addMember } from "../../api/groups.js";
import { useAction } from "../../hooks/useAction.js";
import { showToast } from "../../utils/toast.js";
import Button from "../ui/Button.jsx";
import Card from "../ui/Card.jsx";
import ErrorMessage from "../ui/ErrorMessage.jsx";
import Input from "../ui/Input.jsx";

export default function AddMember({ courseId, onAdded }) {
  const { run, running, error } = useAction(async (form) => {
    const group = await addMember(courseId, new FormData(form).get("emailOrId"));
    onAdded(group);
    form.reset();
    // Members are listed in the order they joined, so the new one is last.
    showToast(`${group.members.at(-1).name} added to ${group.name}`);
  });

  function handleSubmit(event) {
    event.preventDefault();
    run(event.target);
  }

  return (
    <Card>
      <h2 className="text-xl font-bold">Add a member</h2>
      <p className="mb-4 text-sm text-muted">They must be enrolled in this course and not in another group here.</p>
      <form onSubmit={handleSubmit} className="max-w-md space-y-4">
        <Input label="Email or student ID" name="emailOrId" autoComplete="off" required />
        <ErrorMessage message={error} />
        <Button type="submit" loading={running}>
          Add member
        </Button>
      </form>
    </Card>
  );
}
