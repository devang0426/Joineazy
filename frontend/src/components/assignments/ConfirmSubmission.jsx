import { useState } from "react";
import { confirmSubmission } from "../../api/assignments.js";
import { useAction } from "../../hooks/useAction.js";
import Button from "../ui/Button.jsx";
import ErrorMessage from "../ui/ErrorMessage.jsx";
import Modal from "../ui/Modal.jsx";

// Two steps: the first button only opens the dialog, the second one saves.
export default function ConfirmSubmission({ assignmentId, onConfirmed }) {
  const [open, setOpen] = useState(false);
  const { run, running, error } = useAction(async () => onConfirmed(await confirmSubmission(assignmentId)));

  return (
    <>
      <Button onClick={() => setOpen(true)}>Yes, I have submitted</Button>

      <Modal open={open} title="Confirm your submission" onClose={() => setOpen(false)}>
        <p className="mb-4 text-muted">
          Only confirm once your work is in OneDrive. Your group and professor will see it, and it cannot be undone.
        </p>
        <ErrorMessage message={error} />
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={run} disabled={running}>
            Confirm submission
          </Button>
        </div>
      </Modal>
    </>
  );
}
