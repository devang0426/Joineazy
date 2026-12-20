import { Link } from "react-router";
import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";
import ErrorMessage from "../../components/ui/ErrorMessage.jsx";
import Input from "../../components/ui/Input.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useAction } from "../../hooks/useAction.js";

export default function Login() {
  const { login } = useAuth();
  const { run, running, error } = useAction(login);

  function handleSubmit(event) {
    event.preventDefault();
    run(Object.fromEntries(new FormData(event.target)));
  }

  return (
    <main className="mx-auto max-w-sm px-4 py-12">
      <h1 className="mb-6 text-center text-2xl font-semibold">Log in to Joineazy</h1>
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Email" name="email" type="email" autoComplete="email" required />
          <Input label="Password" name="password" type="password" autoComplete="current-password" required />
          <ErrorMessage message={error} />
          <Button type="submit" disabled={running} className="w-full">
            {running ? "Logging in..." : "Log in"}
          </Button>
        </form>
      </Card>
      <p className="mt-4 text-center text-sm text-muted">
        New student?{" "}
        <Link to="/register" className="font-medium text-accent underline">
          Create an account
        </Link>
      </p>
    </main>
  );
}
