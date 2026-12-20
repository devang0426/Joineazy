import { useState } from "react";
import { ExternalLink } from "lucide-react";
import Badge from "../components/ui/Badge.jsx";
import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";
import Input from "../components/ui/Input.jsx";
import Modal from "../components/ui/Modal.jsx";
import ProgressBar from "../components/ui/ProgressBar.jsx";

const statuses = ["Pending", "Overdue", "Submitted", "Late", "Completed"];

// Temporary page for checking the UI components. Removed in feature 03.
export default function ComponentPreview() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <h1 className="text-2xl font-semibold">UI components</h1>

      <Card className="flex flex-wrap gap-3">
        <Button onClick={() => setModalOpen(true)}>Yes, I have submitted</Button>
        <Button variant="secondary">
          <ExternalLink className="h-5 w-5" aria-hidden="true" />
          Open OneDrive
        </Button>
        <Button variant="danger">Remove</Button>
        <Button disabled>Saving</Button>
      </Card>

      <Card className="flex flex-wrap gap-3">
        {statuses.map((status) => (
          <Badge key={status} status={status} />
        ))}
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="space-y-4">
          <Input label="Group name" placeholder="Team Alpha" />
          <Input label="Email" type="email" defaultValue="asha@" error="Enter a valid email" />
        </Card>
        <Card className="space-y-4">
          <ProgressBar label="Team Alpha" value={3} total={4} />
          <ProgressBar label="Team Beta" value={4} total={4} />
          <ProgressBar label="Team Gamma" value={0} total={3} />
        </Card>
      </div>

      <Modal open={modalOpen} title="Confirm your submission" onClose={() => setModalOpen(false)}>
        <p className="mb-6 text-muted">Only confirm once your work is in OneDrive. This cannot be undone.</p>
        <div className="flex flex-wrap justify-end gap-3">
          <Button variant="secondary" onClick={() => setModalOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setModalOpen(false)}>Confirm submission</Button>
        </div>
      </Modal>
    </main>
  );
}
