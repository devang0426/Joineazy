import { createGroup } from "../../api/groups.js";
import { useAction } from "../../hooks/useAction.js";
import { showToast } from "../../utils/toast.js";
import Button from "../ui/Button.jsx";
import Card from "../ui/Card.jsx";
import ErrorMessage from "../ui/ErrorMessage.jsx";
import Input from "../ui/Input.jsx";

export default function CreateGroup({ course, onCreated }) {
  const { run, running, error } = useAction(async (name) => {
    onCreated(await createGroup(course.id, name));
    showToast("Group created. You are its leader.");
  });

  function handleSubmit(event) {
    event.preventDefault();
    run(new FormData(event.target).get("name"));
  }

  return (
    <>
      <h1 className="mb-2 text-4xl leading-tight font-extrabold tracking-tight">My group</h1>
      <p className="mb-6 text-muted">
        You are not in a group in {course.code} yet. Create one and you become its leader, or ask a classmate to
        add you to theirs.
      </p>
      <Card className="max-w-md">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Group name" name="name" maxLength={60} required />
          <ErrorMessage message={error} />
          <Button type="submit" loading={running}>
            Create group
          </Button>
        </form>
      </Card>
    </>
  );
}
