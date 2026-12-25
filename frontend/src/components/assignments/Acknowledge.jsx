import { useState } from "react";
import { acknowledge } from "../../api/assignments.js";
import { useAction } from "../../hooks/useAction.js";
import { showToast } from "../../utils/toast.js";
import Button from "../ui/Button.jsx";
import ErrorMessage from "../ui/ErrorMessage.jsx";
import Modal from "../ui/Modal.jsx";

// Two steps: the first button only opens the dialog, the second one saves.
export default function Acknowledge({ assignmentId, title, note, doneMessage, onAcknowledged }) {
  const [open, setOpen] = useState(false);
  const { run, running, error } = useAction(async () => {
    onAcknowledged(await acknowledge(assignmentId));
    showToast(doneMessage);
  });

  return (
    <>
      <Button onClick={() => setOpen(true)}>Acknowledge submission</Button>

      <Modal open={open} title={title} onClose={() => setOpen(false)}>
        <p className="mb-4 text-muted">{note}</p>
        <ErrorMessage message={error} />
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={run} loading={running}>
            Acknowledge
          </Button>
        </div>
      </Modal>
    </>
  );
}
