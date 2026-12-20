import bcrypt from "bcryptjs";
import { createAssignment } from "../queries/assignments.queries.js";
import { addMember, createGroup, findGroupOfStudent } from "../queries/groups.queries.js";
import { confirmSubmission } from "../queries/submissions.queries.js";
import { findUserForLogin } from "../queries/users.queries.js";
import { pool } from "./pool.js";

// Demo accounts. They all share this password.
const DEMO_PASSWORD = "password123";

const users = [
  { name: "Prof. Meera Rao", email: "professor@joineazy.test", studentId: null, role: "admin" },
  { name: "Asha Verma", email: "asha@joineazy.test", studentId: "S101", role: "student" },
  { name: "Rohan Gupta", email: "rohan@joineazy.test", studentId: "S102", role: "student" },
  { name: "Neha Singh", email: "neha@joineazy.test", studentId: "S103", role: "student" },
  { name: "Devang Sharma", email: "devang@joineazy.test", studentId: "S104", role: "student" },
  { name: "Isha Patel", email: "isha@joineazy.test", studentId: "S105", role: "student" },
];

const daysFromNow = (days) => new Date(Date.now() + days * 24 * 60 * 60 * 1000);

async function addUsers() {
  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);

  for (const user of users) {
    await pool.query(
      `INSERT INTO users (name, email, student_id, password_hash, role)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT DO NOTHING`,
      [user.name, user.email, user.studentId, passwordHash, user.role]
    );
  }
}

async function hasCoursework() {
  const { rows } = await pool.query(
    `SELECT EXISTS (SELECT 1 FROM groups) OR EXISTS (SELECT 1 FROM assignments) AS found`
  );
  return rows[0].found;
}

// Isha is left without a group, so creating one can be tried with that account.
async function addCoursework() {
  const [professor, asha, rohan, neha, devang] = await Promise.all(
    users.slice(0, 5).map((user) => findUserForLogin(user.email))
  );

  await createGroup("Team Alpha", asha.id);
  await createGroup("Team Beta", neha.id);
  const alpha = await findGroupOfStudent(asha.id);
  const beta = await findGroupOfStudent(neha.id);
  await addMember(alpha.id, rohan.id);
  await addMember(beta.id, devang.id);

  const shared = { onedriveLink: "https://onedrive.live.com/", assignedTo: "all", groupIds: [] };

  const requirements = await createAssignment(
    {
      ...shared,
      title: "Requirements document",
      description: "List the users, the problem and the main features of your project.",
      dueDate: daysFromNow(-2),
    },
    professor.id
  );
  const database = await createAssignment(
    {
      ...shared,
      title: "Database design project",
      description: "Design the tables for your project.\nInclude an ER diagram and explain two decisions.",
      dueDate: daysFromNow(7),
    },
    professor.id
  );
  await createAssignment(
    {
      ...shared,
      title: "API design review",
      description: "Document your endpoints and review the design with your group.",
      dueDate: daysFromNow(14),
      assignedTo: "groups",
      groupIds: [beta.id],
    },
    professor.id
  );

  await confirmSubmission(requirements, asha.id);
  await confirmSubmission(requirements, neha.id);
  await confirmSubmission(database, asha.id);
  await confirmSubmission(database, rohan.id);
  await confirmSubmission(database, devang.id);
}

await addUsers();
if (await hasCoursework()) {
  console.log("Groups or assignments already exist, so no demo coursework was added");
} else {
  await addCoursework();
}
await pool.end();

console.log(`Demo accounts are ready. Password: ${DEMO_PASSWORD}`);
