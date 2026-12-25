import { useEffect, useState } from "react";

// Loads a page's data when the page opens, again when a value in `dependencies`
// changes (such as the id in the URL), and again when `reload` is called.
export function useLoad(load, dependencies = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError("");
    load()
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [attempt, ...dependencies]);

  return { data, setData, loading, error, reload: () => setAttempt((count) => count + 1) };
}
