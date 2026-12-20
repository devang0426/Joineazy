import jwt from "jsonwebtoken";

// Reads "Authorization: Bearer <token>" and sets req.user to { id, role }.
export function requireAuth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ error: "Please log in again" });
  }
  next();
}

export function requireRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({ error: "You do not have access to this" });
    }
    next();
  };
}
