import { Link } from "react-router";
import AuthLayout from "../../components/AuthLayout.jsx";
import DemoLogin from "../../components/DemoLogin.jsx";
import Button from "../../components/ui/Button.jsx";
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
    <AuthLayout title="Log in to Joineazy" formation="group">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Email" name="email" type="email" autoComplete="email" required />
        <Input label="Password" name="password" type="password" autoComplete="current-password" required />
        <ErrorMessage message={error} />
        <Button type="submit" disabled={running} className="w-full">
          {running ? "Logging in..." : "Log in"}
        </Button>
      </form>
      <p className="mt-6 text-muted">
        New student?{" "}
        <Link to="/register" className="font-semibold text-accent underline underline-offset-4">
          Create an account
        </Link>
      </p>
      <div className="mt-8 border-t-2 border-line pt-6">
        <DemoLogin />
      </div>
    </AuthLayout>
  );
}
