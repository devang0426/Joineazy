import { useState } from "react";

// Checks form fields in the browser before anything is sent. `rules` maps a field
// name to a function that returns an error message, or "" when the value is fine.
// A field is checked when the person leaves it, then again as they fix it.
export function useFieldErrors(rules) {
  const [errors, setErrors] = useState({});

  const check = (name, value) => setErrors((current) => ({ ...current, [name]: rules[name]?.(value) ?? "" }));

  const onBlur = (event) => check(event.target.name, event.target.value);
  const onChange = (event) => errors[event.target.name] && check(event.target.name, event.target.value);

  // Checks every field at once, on submit. Returns true when all of them pass.
  function checkAll(values) {
    const found = Object.fromEntries(Object.entries(rules).map(([name, rule]) => [name, rule(values[name] ?? "")]));
    setErrors(found);
    return Object.values(found).every((message) => !message);
  }

  return { errors, onBlur, onChange, checkAll };
}
