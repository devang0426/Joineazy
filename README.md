# Joineazy – Student, Group & Assignment Management

A role-based web app for coursework done in groups. Professors post assignments with
a OneDrive submission link. Students form groups, upload their work to OneDrive, and
confirm in the app that they have submitted. Professors see who has confirmed, by
group and by student.

- **Live app:** https://joineazy-psi.vercel.app
- **Live API:** https://backend-one-sand-32.vercel.app/api/health

### Demo accounts

The landing page and the login page have buttons that log you in as a demo student or
admin (professor) with one click. To log in by hand, all accounts use the password
`password123`.

| Role      | Email                     | Good for trying                                 |
| --------- | ------------------------- | ----------------------------------------------- |
| Professor | `professor@joineazy.test` | Creating assignments, tracking, analytics       |
| Student   | `asha@joineazy.test`      | Managing a group (creator of Team Alpha)        |
| Student   | `neha@joineazy.test`      | Confirming a submission (creator of Team Beta)  |
| Student   | `isha@joineazy.test`      | Creating a group (not in one yet)               |

New accounts created in the app are always students.

## Overview of the implementation

**Students** can register and log in, create a group, add members by email or student
ID, view their assignments, open the OneDrive link, confirm a submission in two steps,
and follow their group's progress.

**Professors** can create, edit and view assignments, give them to all students or to
specific groups, track confirmations by group and by student, and see completion
analytics.

The brief leaves some behaviour open. These are the rules the app follows:

- A student is in one group at a time. Only the group's creator adds or removes
  members, and the creator cannot leave. Other members can leave.
- Adding a member takes effect immediately. The person must already be registered.
- Each student confirms for themselves. Group progress is the share of members who
  have confirmed.
- Confirming after the due date is allowed and shown as "Late". It cannot be undone.
- Students without a group still receive assignments given to all students.

## Tech stack

| Part     | Technology                                                  |
| -------- | ----------------------------------------------------------- |
| Frontend | React, React Router, Tailwind CSS, Vite                     |
| Backend  | Node.js, Express, Zod (validation), jsonwebtoken, bcryptjs  |
| Database | PostgreSQL (Neon), accessed with `pg` and plain SQL         |
| Hosting  | Vercel                                                      |

## Setup and run

You need Node.js 22 or newer and a PostgreSQL database. A free one from
[neon.tech](https://neon.tech) works.

**1. Backend**

```bash
cd backend
npm install
cp .env.example .env      # then fill in the values below
npm run db:setup          # creates the tables
npm run db:seed           # adds demo accounts, groups and assignments
npm run dev               # http://localhost:5000
```

| Variable       | Meaning                                                    |
| -------------- | ---------------------------------------------------------- |
| `DATABASE_URL` | PostgreSQL connection string                               |
| `JWT_SECRET`   | Any long random text, used to sign login tokens            |
| `CLIENT_URL`   | Frontend address allowed to call the API                   |
| `PORT`         | Local port. Not needed on Vercel                           |

**2. Frontend**, in a second terminal

```bash
cd frontend
npm install
npm run dev               # http://localhost:5173
```

The frontend calls `http://localhost:5000` by default. To use another backend, set
`VITE_API_URL` to its address, without `/api`.

## Architecture

```mermaid
flowchart LR
  subgraph Frontend["Frontend (React)"]
    Pages --> ApiLayer["src/api"]
  end
  subgraph Backend["Backend (Express)"]
    Routes --> Middleware["Middleware: login, role, validation"]
    Middleware --> Controllers
    Controllers --> Queries
  end
  ApiLayer -- "JSON + Bearer token" --> Routes
  Queries -- "SQL" --> DB[(PostgreSQL)]
```

What happens when a student confirms a submission:

1. The first button only opens a dialog. The second one calls `confirmSubmission(id)`
   ([ConfirmSubmission.jsx](frontend/src/components/assignments/ConfirmSubmission.jsx)
   and [api/assignments.js](frontend/src/api/assignments.js)), which adds the token.
2. Express matches `POST /api/assignments/:id/submission`
   ([assignments.routes.js](backend/src/routes/assignments.routes.js)).
3. `requireAuth` checks the token, then `requireRole("student")` checks the role.
4. The controller asks the `expected_submissions` view whether this assignment was given
   to this student, and answers 404 if not
   ([assignments.controller.js](backend/src/controllers/assignments.controller.js)).
5. The query inserts one row with `ON CONFLICT DO NOTHING`, so confirming twice keeps
   the first time ([submissions.queries.js](backend/src/queries/submissions.queries.js)).
   The updated assignment, with every group member, is sent back.
6. React swaps in the new data without reloading. The badge changes and the student's
   block joins the group's progress.

```
backend/src/
  routes/        URLs and their middleware
  middleware/    login check, role check, validation, errors
  controllers/   product rules and responses
  queries/       all SQL
  db/            connection pool, schema, setup and seed scripts

frontend/src/
  api/           calls to the backend
  pages/         one file per screen: auth/, student/, admin/
  components/    shared parts, with basic ones in ui/
  context/       the logged-in user
  hooks/         loading and error state
```

## API endpoints

All paths start with `/api`. Protected endpoints need `Authorization: Bearer <token>`.
Errors always look like `{ "error": "A message for the user" }`.

| Method | Path                           | Access    | Purpose                                         |
| ------ | ------------------------------ | --------- | ----------------------------------------------- |
| GET    | `/health`                      | Public    | Check that the API and database are up          |
| POST   | `/auth/register`               | Public    | Create a student account                        |
| POST   | `/auth/login`                  | Public    | Log in and get a token                          |
| GET    | `/auth/me`                     | Logged in | Current user                                    |
| POST   | `/groups`                      | Student   | Create a group                                  |
| GET    | `/groups/me`                   | Student   | My group and its members, or `null`             |
| POST   | `/groups/me/members`           | Student   | Add a member by email or student ID             |
| DELETE | `/groups/me/members/:userId`   | Student   | Remove a member, or leave the group             |
| GET    | `/groups`                      | Professor | All groups                                      |
| GET    | `/assignments`                 | Logged in | Professor: all. Student: only their own         |
| GET    | `/assignments/:id`             | Logged in | One assignment, with the same rule              |
| POST   | `/assignments`                 | Professor | Create an assignment                            |
| PUT    | `/assignments/:id`             | Professor | Edit an assignment                              |
| POST   | `/assignments/:id/submission`  | Student   | Confirm my submission                           |
| GET    | `/assignments/:id/submissions` | Professor | Who has confirmed, with their groups            |
| GET    | `/analytics`                   | Professor | Totals and completion by assignment and group   |

<details>
<summary>Request bodies</summary>

```jsonc
// POST /auth/register
{ "name": "Asha Verma", "email": "asha@example.com", "studentId": "S101", "password": "at least 8 characters" }

// POST /auth/login
{ "email": "asha@example.com", "password": "..." }

// POST /groups
{ "name": "Team Alpha" }

// POST /groups/me/members
{ "emailOrId": "S102" }

// POST /assignments and PUT /assignments/:id
{
  "title": "Database design project",
  "description": "Design the tables for your project.",
  "dueDate": "2026-12-30T16:30:00.000Z",
  "onedriveLink": "https://onedrive.live.com/...",
  "assignedTo": "groups",
  "groupIds": [1, 2]
}
```

`assignedTo` is `"all"` or `"groups"`. `groupIds` is only used with `"groups"`.

</details>

## Database schema

```mermaid
erDiagram
  users ||--o{ groups : creates
  users ||--o| group_members : "joins as"
  groups ||--o{ group_members : has
  users ||--o{ assignments : posts
  assignments ||--o{ assignment_groups : "is given to"
  groups ||--o{ assignment_groups : receives
  assignments ||--o{ submissions : has
  users ||--o{ submissions : confirms

  users {
    int id PK
    text name
    text email UK
    text student_id UK "empty for professors"
    text password_hash
    text role "student or admin"
    timestamptz created_at
  }
  groups {
    int id PK
    text name
    int created_by FK
    timestamptz created_at
  }
  group_members {
    int user_id PK, FK
    int group_id FK
    timestamptz joined_at
  }
  assignments {
    int id PK
    text title
    text description
    timestamptz due_date
    text onedrive_link
    text assigned_to "all or groups"
    int created_by FK
    timestamptz created_at
  }
  assignment_groups {
    int assignment_id PK, FK
    int group_id PK, FK
  }
  submissions {
    int assignment_id PK, FK
    int user_id PK, FK
    timestamptz confirmed_at
  }
```

- `group_members` uses `user_id` alone as its primary key, so the database itself
  allows only one group per student.
- `submissions` has one row per student and assignment, so nobody can confirm twice.
- The view `expected_submissions` lists every student who should submit each
  assignment, with their group and confirmation time. Student pages, tracking and
  analytics all read from it.

The full definition is in [backend/src/db/schema.sql](backend/src/db/schema.sql).

## Key design decisions

- **Confirmations are stored per student, not per group.** The brief asks for both
  group-wise and student-wise tracking, and one row per student gives both.
- **Progress is calculated, never stored.** It stays correct when members join or leave.
- **One view decides who receives an assignment.** Access checks and statistics use the
  same rule, so the pages cannot disagree.
- **Plain SQL instead of an ORM.** Six tables do not need one, and each query can be
  read directly.
- **Professors cannot sign up.** Registration always creates a student, so nobody can
  give themselves professor access. Professor accounts come from the seed script.
- **The backend makes every access decision.** Hiding pages in React is only for
  convenience.
- **The token is kept in `localStorage`.** The two sites are on different domains, where
  browsers may block cookies. The trade-off is exposure to XSS, so the app never
  renders raw HTML.

## Interface decisions

- **One visual idea: blocks joining together.** Each student is a block, and a group's
  blocks close up into one piece when everyone has confirmed. The same idea runs through
  the landing page, the logo and group progress.
- **Motion answers what the person did.** The landing page is the one big animation.
  Inside the app, things move only after an action: confirming, filtering, adding a
  member. Nothing makes the user wait, and analytics numbers always end on the exact
  value.
- **Reduced motion is respected.** If the device asks for less motion, every animation
  shows its final state at once.
- **One-click demo logins** let a reviewer try both roles without signing up.

## Known limitations and trade-offs

- **Confirmations cannot be undone.** The brief treats a confirmation as a final
  acknowledgement, so the dialog says this before saving.
- **Files stay in OneDrive.** The app stores the link and the confirmation, not the
  work itself, as the brief asks.
- **Tokens last seven days and cannot be revoked early.** That keeps the backend
  stateless. A real product would add short-lived tokens with refresh.
- **The demo accounts are shared.** Anyone using the live demo sees what others
  changed. `npm run db:seed` adds the demo coursework again when there are no groups or
  assignments.

## How it was tested

Each feature was checked against the "Done when" list in its spec in
[context/features/](context/features/):

- API checks for each endpoint, including wrong roles, other groups' assignments,
  missing items and confirming twice
- Scripted browser runs in Chrome at desktop and phone width, looking for console
  errors and horizontal overflow
- The animations with reduced motion turned on
- The full flow on the live site: register, form a group, create an assignment,
  confirm, track and see the analytics

These scripts were run by hand while building and are not in the repository yet.
Turning them into automated tests is the first next step below.

## Deployment decisions

- **Two Vercel projects from one repository**, with root directories `frontend` and
  `backend`. Every push to `main` deploys both.
- **Express runs as a Vercel function.** `app.js` exports the app for Vercel, and
  `server.js` starts it locally.
- **Neon hosts PostgreSQL**, using its pooled connection string because serverless
  functions open many short connections.
- **`frontend/vercel.json` sends every URL to `index.html`**, so refreshing a page such
  as `/assignments` works.
- **CORS allows only the frontend's address**, set with `CLIENT_URL`.

## Possible next steps

- Automated tests: API tests with a test database, and a few browser tests for the main
  flows, run on every push
- Invitations that a student can accept or decline
- Password reset and email reminders before the due date
