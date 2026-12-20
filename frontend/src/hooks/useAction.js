import { useState } from "react";

// Wraps an API call made by a form or button, and tracks its loading and error state.
export function useAction(action) {
  const [running, setRunning] = useState(false);
  const [error, setError] = useState("");

  async function run(...args) {
    setError("");
    setRunning(true);
    try {
      await action(...args);
    } catch (err) {
      setError(err.message);
    } finally {
      setRunning(false);
    }
  }

  return { run, running, error };
}
