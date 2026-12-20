export function notFound(req, res) {
  res.status(404).json({ error: "Not found" });
}

// Express recognises an error handler by its four parameters.
export function errorHandler(err, req, res, next) {
  const status = err.status || 500;

  if (status < 500) return res.status(status).json({ error: err.message });

  console.error(err);
  res.status(500).json({ error: "Something went wrong. Please try again." });
}
