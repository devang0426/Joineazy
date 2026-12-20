import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UNIQUE_VIOLATION } from "../db/pool.js";
import { createStudent, findUserById, findUserForLogin } from "../queries/users.queries.js";

const createToken = (user) =>
  jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });

export async function register(req, res) {
  const { password, ...details } = req.body;
  const passwordHash = await bcrypt.hash(password, 10);

  try {
    const user = await createStudent({ ...details, passwordHash });
    res.status(201).json({ token: createToken(user), user });
  } catch (err) {
    if (err.code !== UNIQUE_VIOLATION) throw err;

    const field = err.constraint === "users_email_key" ? "email" : "student ID";
    res.status(409).json({ error: `An account with this ${field} already exists` });
  }
}

export async function login(req, res) {
  const found = await findUserForLogin(req.body.email);
  const passwordMatches = found && (await bcrypt.compare(req.body.password, found.passwordHash));

  // One message for both cases, so nobody can find out which emails are registered.
  if (!passwordMatches) return res.status(401).json({ error: "Wrong email or password" });

  const { passwordHash, ...user } = found;
  res.json({ token: createToken(user), user });
}

export async function getMe(req, res) {
  const user = await findUserById(req.user.id);
  if (!user) return res.status(401).json({ error: "Please log in again" });

  res.json(user);
}
