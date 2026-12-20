// PostgreSQL's codes for an id that is malformed, too large, or points to nothing.
const BAD_ID_CODES = ["22P02", "22003", "23503"];

export function notFound(req, res) {
  res.status(404).json({ error: "Not found" });
}

// Express recognises an error handler by its four parameters.
export function errorHandler(err, req, res, next) {
  if (BAD_ID_CODES.includes(err.code)) return res.status(404).json({ error: "That item does not exist" });

  const status = err.status || 500;
  if (status < 500) return res.status(status).json({ error: err.message });

  console.error(err);
  res.status(500).json({ error: "Something went wrong. Please try again." });
}
