import { useState } from "react";
import { Link } from "react-router";
import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";
import Input from "../../components/ui/Input.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const details = Object.fromEntries(new FormData(event.target));

    setError("");
    setSubmitting(true);
    try {
      await register(details);
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-sm px-4 py-12">
      <h1 className="mb-6 text-center text-2xl font-semibold">Create a student account</h1>
      <Card>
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
          {error && (
            <p role="alert" className="text-sm text-error">
              {error}
            </p>
          )}
          <Button type="submit" disabled={submitting} className="w-full">
            {submitting ? "Creating account..." : "Create account"}
          </Button>
        </form>
      </Card>
      <p className="mt-4 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-accent underline">
          Log in
        </Link>
      </p>
    </main>
  );
}
