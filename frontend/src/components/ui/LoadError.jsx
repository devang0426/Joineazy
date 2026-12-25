import { RotateCw } from "lucide-react";
import { Link } from "react-router";
import Button from "./Button.jsx";
import Card from "./Card.jsx";
import ErrorMessage from "./ErrorMessage.jsx";

// Shown when a page could not load its data. "Home" goes to the user's own start page.
export default function LoadError({ message, onRetry }) {
  return (
    <Card className="max-w-md space-y-4">
      <ErrorMessage message={message} />
      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" onClick={onRetry}>
          <RotateCw className="h-5 w-5" aria-hidden="true" />
          Try again
        </Button>
        <Button as={Link} to="/" variant="secondary">
          Back to home
        </Button>
      </div>
    </Card>
  );
}
