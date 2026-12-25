import { Link } from "react-router";
import AuthLayout from "../../components/AuthLayout.jsx";
import Button from "../../components/ui/Button.jsx";
import ErrorMessage from "../../components/ui/ErrorMessage.jsx";
import Input from "../../components/ui/Input.jsx";
import PasswordInput from "../../components/ui/PasswordInput.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useAction } from "../../hooks/useAction.js";
import { useFieldErrors } from "../../hooks/useFieldErrors.js";
import { emailRule, nameRule, newPasswordRule, studentIdRule } from "../../utils/validation.js";

const rules = { name: nameRule, email: emailRule, studentId: studentIdRule, password: newPasswordRule };

export default function Register() {
  const { register } = useAuth();
  const { run, running, error } = useAction(register);
  const { errors, onBlur, onChange, checkAll } = useFieldErrors(rules);

  function handleSubmit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.target));
    if (checkAll(values)) run(values);
  }

  return (
    <AuthLayout title="Create a student account" formation="members">
      <form noValidate onSubmit={handleSubmit} onBlur={onBlur} onChange={onChange} className="space-y-4">
        <Input label="Full name" name="name" autoComplete="name" error={errors.name} />
        <Input label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
        <Input label="Student ID" name="studentId" autoComplete="off" error={errors.studentId} />
        <PasswordInput
          label="Password"
          name="password"
          autoComplete="new-password"
          hint="At least 8 characters"
          error={errors.password}
        />
        <ErrorMessage message={error} />
        <Button type="submit" loading={running} className="w-full">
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
