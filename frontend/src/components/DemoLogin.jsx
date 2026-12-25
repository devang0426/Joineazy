import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useAction } from "../hooks/useAction.js";
import Button from "./ui/Button.jsx";
import ErrorMessage from "./ui/ErrorMessage.jsx";

// Public demo accounts, created by the backend's seed script.
const demoAccounts = [
  { label: "Demo student", email: "neha@joineazy.test" },
  { label: "Demo professor", email: "professor@joineazy.test" },
];

export default function DemoLogin() {
  const { login } = useAuth();
  const { run, running, error } = useAction(login);
  // Only the button that was clicked shows the spinner.
  const [clicked, setClicked] = useState("");

  return (
    <div>
      <p className="mb-3 font-semibold">Just looking around? Log in with one click:</p>
      <div className="flex flex-wrap gap-3">
        {demoAccounts.map(({ label, email }) => (
          <Button
            key={email}
            variant="secondary"
            disabled={running}
            loading={running && clicked === email}
            onClick={() => {
              setClicked(email);
              run({ email, password: "password123" });
            }}
          >
            {label}
          </Button>
        ))}
      </div>
      {error && (
        <div className="mt-3 w-fit bg-surface px-3 py-2">
          <ErrorMessage message={error} />
        </div>
      )}
    </div>
  );
}
