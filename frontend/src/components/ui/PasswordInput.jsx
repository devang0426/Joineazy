import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import Input from "./Input.jsx";

export default function PasswordInput(props) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;

  return (
    <Input
      {...props}
      type={visible ? "text" : "password"}
      action={
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="rounded-sm p-2 text-muted hover:text-ink"
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </button>
      }
    />
  );
}
