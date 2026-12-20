import { Link } from "react-router";
import AuthLayout from "../../components/AuthLayout.jsx";
import Button from "../../components/ui/Button.jsx";
import ErrorMessage from "../../components/ui/ErrorMessage.jsx";
import Input from "../../components/ui/Input.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useAction } from "../../hooks/useAction.js";

export default function Register() {
  const { register } = useAuth();
  const { run, running, error } = useAction(register);

  function handleSubmit(event) {
    event.preventDefault();
    run(Object.fromEntries(new FormData(event.target)));
  }

  return (
    <AuthLayout title="Create a student account" formation="members">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Full name" name="name" autoComplete="name" required />
        <Input label="Email" name="email" type="email" autoComplete="email" required />
        <Input label="Student ID" name="studentId" autoComplete="off" required />
        <Input
          label="Password (at least 8 characters)"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
        />
        <ErrorMessage message={error} />
        <Button type="submit" disabled={running} className="w-full">
          {running ? "Creating account..." : "Create account"}
        </Button>
      </form>
      <p className="mt-6 text-muted">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-accent underline underline-offset-4">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
