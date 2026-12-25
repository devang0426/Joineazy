import gsap from "gsap";
import { useEffect, useRef } from "react";
import { Link } from "react-router";
import AuthLayout from "../../components/AuthLayout.jsx";
import DemoLogin from "../../components/DemoLogin.jsx";
import Button from "../../components/ui/Button.jsx";
import ErrorMessage from "../../components/ui/ErrorMessage.jsx";
import Input from "../../components/ui/Input.jsx";
import PasswordInput from "../../components/ui/PasswordInput.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useAction } from "../../hooks/useAction.js";
import { useFieldErrors } from "../../hooks/useFieldErrors.js";
import { prefersLessMotion } from "../../utils/motion.js";
import { emailRule, passwordRule } from "../../utils/validation.js";

const rules = { email: emailRule, password: passwordRule };

export default function Login() {
  const { login } = useAuth();
  const { run, running, error } = useAction(login);
  const { errors, onBlur, onChange, checkAll } = useFieldErrors(rules);
  const form = useRef(null);

  // When the server says no, the form shakes once, like a head shake.
  useEffect(() => {
    if (!error || prefersLessMotion) return;
    gsap.to(form.current, { keyframes: { x: [0, -10, 10, -6, 6, 0] }, duration: 0.4, ease: "power1.inOut" });
  }, [error]);

  function handleSubmit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.target));
    if (checkAll(values)) run(values);
  }

  return (
    <AuthLayout title="Log in to Joineazy" formation="group">
      <form ref={form} noValidate onSubmit={handleSubmit} onBlur={onBlur} onChange={onChange} className="space-y-4">
        <Input label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
        <PasswordInput label="Password" name="password" autoComplete="current-password" error={errors.password} />
        <ErrorMessage message={error} />
        <Button type="submit" loading={running} className="w-full">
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
