# Architecture Context

## Stack

| Layer      | Technology                      | Role                                    |
| ---------- | ------------------------------- | --------------------------------------- |
| Frontend   | React (Vite) + React Router     | Pages, navigation, forms                |
| Styling    | Tailwind CSS v4                 | Design tokens and layout                |
| Animation  | GSAP                            | Landing page and in-app motion          |
| API        | Node.js + Express 5             | REST endpoints and business rules       |
| Validation | Zod                             | Checks request bodies                   |
| Auth       | jsonwebtoken + bcryptjs         | Signed tokens and password hashing      |
| Database   | PostgreSQL on Neon, via `pg`    | All application data, plain SQL         |
| Hosting    | Vercel (two projects, one repo) | One for `frontend/`, one for `backend/` |

The language is JavaScript with ES modules on both sides.

## System Flow

```
React page -> src/api -> Express route -> middleware -> controller -> queries -> PostgreSQL
```

## System Boundaries

- `frontend/src/` — everything the user sees. Talks to the backend only through
  `src/api/`.
- `backend/src/routes/` — maps each URL to its middleware and controller.
- `backend/src/middleware/` — login check, role check, validation, error handler.
- `backend/src/controllers/` — applies the product rules and sends the response.
- `backend/src/queries/` — the only place that contains SQL (besides `db/`).
- `backend/src/db/` — connection pool, `schema.sql`, setup and seed scripts.

## Storage Model

PostgreSQL is the only store. Submitted files stay in OneDrive; we keep the link.

| Table           | Columns                                                                                                    |
| --------------- | ---------------------------------------------------------------------------------------------------------- |
| `users`         | id, name, email (unique), student_id (unique, null for professors), password_hash, role, created_at        |
| `courses`       | id, code (unique), title, professor_id -> users, created_at                                                |
| `enrollments`   | course_id -> courses, student_id -> users (composite primary key), enrolled_at                             |
| `groups`        | id, course_id, name, leader_id, created_at. (course_id, leader_id) -> enrollments                          |
| `group_members` | course_id, user_id, group_id (**primary key on course_id, user_id**), joined_at                            |
| `assignments`   | id, course_id -> courses, title, description, due_date, onedrive_link, type (`individual` / `group`), created_by -> users, created_at |
| `submissions`   | id, assignment_id -> assignments, user_id -> users **or** group_id -> groups, acknowledged_by -> users, acknowledged_at |

```mermaid
erDiagram
  users ||--o{ courses : teaches
  courses ||--o{ enrollments : has
  users ||--o{ enrollments : "enrolls in"
  courses ||--o{ groups : has
  enrollments ||--o{ groups : leads
  groups ||--o{ group_members : has
  enrollments ||--o| group_members : "joins as"
  courses ||--o{ assignments : has
  assignments ||--o{ submissions : has
  users ||--o{ submissions : "acknowledges (individual)"
  groups ||--o{ submissions : "acknowledges (group)"
```

- The primary key on `group_members` (course_id, user_id) allows one group per
  student in each course.
- `group_members` references `groups (id, course_id)` and `enrollments`, so a member
  is always enrolled in the course of their group. A leader must be enrolled too.
- A submission has exactly one owner: `user_id` for individual work, `group_id` for
  group work (a `CHECK` with `num_nonnulls`). The unique keys make a double
  acknowledgment impossible.
- The view `expected_submissions` has one row for every enrolled student and every
  assignment in their course, with their group, who acknowledged, when, and the
  status. For group work it takes the group's row, so the leader's acknowledgment
  counts for every member. All access checks and counts read from it.
- Statuses are **calculated in the view, never stored**: `acknowledged`, `late`
  (after the due date), `pending`, `overdue` (not acknowledged, due date passed).
- `npm run db:setup` drops everything and creates it again. `npm run db:seed` refuses
  to run on a database that already has users.

## API

All paths start with `/api`.

| Method | Path                                 | Who       | Purpose                                                                                 |
| ------ | ------------------------------------ | --------- | --------------------------------------------------------------------------------------- |
| GET    | `/health`                            | Public    | Check the API and database are up                                                       |
| POST   | `/auth/register`                     | Public    | Create a student account                                                                |
| POST   | `/auth/login`                        | Public    | Get a token                                                                             |
| GET    | `/auth/me`                           | Any       | Current user                                                                            |
| GET    | `/courses`                           | Any       | Student: enrolled courses. Professor: courses taught, counts                            |
| GET    | `/courses/:id`                       | Any       | Course with assignments; professors also get its students                               |
| GET    | `/courses/:id/group`                 | Student   | My group in this course, with leader and members, or `null`                             |
| POST   | `/courses/:id/groups`                | Student   | Create a group; I become its leader                                                     |
| POST   | `/courses/:id/groups`                | Professor | `{ name, leaderId, memberIds }` from enrolled students without a group                  |
| POST   | `/courses/:id/group/members`         | Student   | Leader adds an enrolled student by email or student ID                                  |
| DELETE | `/courses/:id/group/members/:userId` | Student   | Leader removes a member, or a member leaves                                             |
| GET    | `/courses/:id/groups`                | Professor | Every group in my course, with leader and members                                       |
| GET    | `/assignments/:id`                   | Any       | One assignment in my courses. Students also get their status, group, leader and members |
| POST   | `/assignments`                       | Professor | Create, in a course I teach                                                             |
| PUT    | `/assignments/:id`                   | Professor | Edit; course fixed, type locked once acknowledged                                       |
| POST   | `/assignments/:id/acknowledge`       | Student   | Individual: for me. Group: leader only, for the whole group                             |
| GET    | `/assignments/:id/submissions`       | Professor | Every expected student with status; `?status=` filters                                  |
| GET    | `/analytics`                         | Professor | Counts and completion for my courses; `?courseId=` picks one |

"Any" means any logged-in user.

## Auth and Access Model

- Login returns a JWT holding the user's id and role, valid for 7 days.
- The frontend keeps it in `localStorage` and sends `Authorization: Bearer <token>`.
- `requireAuth` verifies the token. `requireRole("professor")` guards by role.
- Registration always creates a `student`; a role in the request is ignored.
- Hiding a page in React is for convenience. The backend makes the real decision.
- A course or assignment outside your courses returns `404`, so nobody can tell it
  exists. Adding an assignment to someone else's course returns `403`.
- A professor can also make a group in their own course, choosing the leader and
  members from enrolled students without a group (`400` if not enrolled, `409` if
  already grouped). It is saved in one transaction.
- Group rules live in the controllers: only the leader adds or removes members, the
  leader cannot leave, members only join a group in a course they are enrolled in,
  and once a group has acknowledged anything its members are fixed (`409`).
- Only the leader can acknowledge group work (`403` for members, `409` without a
  group). It is saved once, for the group, with `acknowledged_by` set to the leader.

## Invariants

1. Every protected route checks login and role on the server.
2. The acting user comes from the token, never from the request body.
3. All SQL values are parameters (`$1`), never joined into the string.
4. A student can never read or acknowledge an assignment outside their courses.
5. `password_hash` never appears in a response.
6. Multi-table writes (a group and its leader's membership, the seed) use a transaction.
7. Secrets live in `.env` files, which are never committed.
