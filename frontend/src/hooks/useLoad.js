import { useEffect, useState } from "react";

// Loads a page's data once, when the page opens.
export function useLoad(load) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    load()
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { data, setData, loading, error };
}
