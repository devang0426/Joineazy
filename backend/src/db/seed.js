import bcrypt from "bcryptjs";
import { pool, withTransaction } from "./pool.js";

// Demo accounts. They all share this password and log in as <key>@joineazy.test.
const DEMO_PASSWORD = "password123";

const professors = { professor: "Prof. Meera Rao", arjun: "Prof. Arjun Mehta" };

const students = {
  asha: ["Asha Verma", "S101"],
  rohan: ["Rohan Gupta", "S102"],
  neha: ["Neha Singh", "S103"],
  devang: ["Devang Sharma", "S104"],
  isha: ["Isha Patel", "S105"],
  kabir: ["Kabir Khan", "S106"],
  priya: ["Priya Nair", "S107"],
  aman: ["Aman Joshi", "S108"],
};

// `acknowledged` lists [who, day]. For group work "who" is the group's leader.
// Days are counted from today, so -2 means two days ago.
const courses = [
  {
    code: "CS301",
    title: "Database Systems",
    professor: "professor",
    students: ["asha", "rohan", "neha", "devang", "isha", "kabir"],
    // Kabir has no group, so creating one can be tried with that account.
    groups: [
      { name: "Team Alpha", leader: "asha", members: ["rohan", "devang"] },
      { name: "Team Beta", leader: "neha", members: ["isha"] },
    ],
    assignments: [
      {
        title: "ER diagram",
        description: "Draw the ER diagram for a library system and explain each relationship.",
        type: "individual",
        dueInDays: -3,
        acknowledged: [["asha", -4], ["neha", -3.5], ["rohan", -1]],
      },
      {
        title: "Database design project",
        description: "Design the tables for your project.\nInclude an ER diagram and explain two decisions.",
        type: "group",
        dueInDays: 7,
        acknowledged: [["asha", -1]],
      },
      {
        title: "Normalisation case study",
        description: "Take the given order table to third normal form and explain each step.",
        type: "group",
        dueInDays: 4,
      },
      {
        title: "SQL query set",
        description: "Write the ten queries in the handout and paste their results.",
        type: "individual",
        dueInDays: 10,
        acknowledged: [["asha", 0]],
      },
    ],
  },
  {
    code: "CS302",
    title: "Web Development",
    professor: "professor",
    students: ["asha", "rohan", "devang", "priya", "aman"],
    groups: [
      { name: "Web Wizards", leader: "priya", members: ["asha", "rohan"] },
      { name: "Pixel Pushers", leader: "devang", members: ["aman"] },
    ],
    assignments: [
      {
        title: "Personal portfolio page",
        description: "Build a one-page portfolio with HTML and CSS. It must work on a phone.",
        type: "individual",
        dueInDays: 5,
        acknowledged: [["priya", -1], ["aman", 0]],
      },
      {
        title: "REST API project",
        description: "Build a REST API for a to-do app with at least four endpoints.",
        type: "group",
        dueInDays: 12,
        acknowledged: [["devang", -2]],
      },
    ],
  },
  {
    code: "CS305",
    title: "Software Engineering",
    professor: "professor",
    students: ["asha", "neha", "isha", "kabir", "priya", "aman"],
    groups: [
      { name: "Agile Owls", leader: "kabir", members: ["neha", "isha"] },
      { name: "Scrum Squad", leader: "asha", members: ["priya", "aman"] },
    ],
    assignments: [
      {
        title: "Requirements document",
        description: "List the users, the problem and the main features of your project.",
        type: "group",
        dueInDays: -2,
        acknowledged: [["kabir", -3]],
      },
      {
        title: "Reflection essay",
        description: "Write 500 words on what went well in your last sprint and what did not.",
        type: "individual",
        dueInDays: 9,
      },
    ],
  },
  {
    code: "MA201",
    title: "Discrete Mathematics",
    professor: "arjun",
    students: ["rohan", "neha", "devang", "priya"],
    groups: [
      { name: "Proof Masters", leader: "rohan", members: ["neha"] },
      { name: "Number Crunchers", leader: "devang", members: ["priya"] },
    ],
    assignments: [
      {
        title: "Problem set 1",
        description: "Solve problems 1 to 8 on sets and relations. Show every step.",
        type: "individual",
        dueInDays: -5,
        acknowledged: [["rohan", -6], ["neha", -5.5], ["devang", -7]],
      },
      {
        title: "Group proof presentation",
        description: "Present one proof by induction to the class in ten minutes.",
        type: "group",
        dueInDays: 6,
      },
    ],
  },
];

const daysFromNow = (days) => new Date(Date.now() + days * 24 * 60 * 60 * 1000);

async function insertRow(client, sql, values) {
  const { rows } = await client.query(sql, values);
  return rows[0]?.id;
}

// Returns each person's id by their key.
async function addUsers(client) {
  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
  const people = [
    ...Object.entries(professors).map(([key, name]) => [key, name, null, "professor"]),
    ...Object.entries(students).map(([key, [name, studentId]]) => [key, name, studentId, "student"]),
  ];

  const ids = {};
  for (const [key, name, studentId, role] of people) {
    ids[key] = await insertRow(
      client,
      `INSERT INTO users (name, email, student_id, password_hash, role)
       VALUES ($1, $2, $3, $4, $5) RETURNING id`,
      [name, `${key}@joineazy.test`, studentId, passwordHash, role]
    );
  }
  return ids;
}

async function addCourse(client, course, ids) {
  const courseId = await insertRow(
    client,
    `INSERT INTO courses (code, title, professor_id) VALUES ($1, $2, $3) RETURNING id`,
    [course.code, course.title, ids[course.professor]]
  );

  for (const student of course.students) {
    await client.query(`INSERT INTO enrollments (course_id, student_id) VALUES ($1, $2)`, [
      courseId,
      ids[student],
    ]);
  }

  const groupOfLeader = {};
  for (const group of course.groups) {
    const groupId = await insertRow(
      client,
      `INSERT INTO groups (course_id, name, leader_id) VALUES ($1, $2, $3) RETURNING id`,
      [courseId, group.name, ids[group.leader]]
    );
    for (const member of [group.leader, ...group.members]) {
      await client.query(`INSERT INTO group_members (course_id, user_id, group_id) VALUES ($1, $2, $3)`, [
        courseId,
        ids[member],
        groupId,
      ]);
    }
    groupOfLeader[group.leader] = groupId;
  }

  for (const assignment of course.assignments) {
    const assignmentId = await insertRow(
      client,
      `INSERT INTO assignments (course_id, title, description, due_date, onedrive_link, type, created_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
      [
        courseId,
        assignment.title,
        assignment.description,
        daysFromNow(assignment.dueInDays),
        "https://onedrive.live.com/",
        assignment.type,
        ids[course.professor],
      ]
    );

    for (const [person, day] of assignment.acknowledged ?? []) {
      const isGroup = assignment.type === "group";
      await client.query(
        `INSERT INTO submissions (assignment_id, user_id, group_id, acknowledged_by, acknowledged_at)
         VALUES ($1, $2, $3, $4, $5)`,
        [
          assignmentId,
          isGroup ? null : ids[person],
          isGroup ? groupOfLeader[person] : null,
          ids[person],
          daysFromNow(day),
        ]
      );
    }
  }
}

const { rows } = await pool.query(`SELECT EXISTS (SELECT 1 FROM users) AS found`);
if (rows[0].found) {
  console.log("The database already has data. Run npm run db:setup first to reset it.");
} else {
  await withTransaction(async (client) => {
    const ids = await addUsers(client);
    for (const course of courses) await addCourse(client, course, ids);
  });
  console.log(`Demo data is ready. Password: ${DEMO_PASSWORD}`);
}
await pool.end();
