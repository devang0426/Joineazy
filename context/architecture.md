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

| Table               | Columns                                                                                                          |
| ------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `users`             | id, name, email (unique), student_id (unique, null for admin), password_hash, role, created_at                   |
| `groups`            | id, name, created_by -> users, created_at                                                                        |
| `group_members`     | user_id (**primary key**) -> users, group_id -> groups, joined_at                                                |
| `assignments`       | id, title, description, due_date, onedrive_link, assigned_to (`all` / `groups`), created_by -> users, created_at |
| `assignment_groups` | assignment_id -> assignments, group_id -> groups (composite primary key)                                         |
| `submissions`       | assignment_id -> assignments, user_id -> users (composite primary key), confirmed_at                             |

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
```

- `group_members.user_id` as the primary key is what enforces one group per student.
- The key on `submissions` makes a double confirmation impossible.
- The view `expected_submissions` lists every student who should submit each
  assignment, with their group and confirmation time. All access checks and counts
  read from it.
- Progress, "Completed" and "Late" are **calculated in queries, never stored**.

## API

All paths start with `/api`.

| Method | Path                           | Who     | Purpose                                  |
| ------ | ------------------------------ | ------- | ---------------------------------------- |
| GET    | `/health`                      | Public  | Check the API and database are up        |
| POST   | `/auth/register`               | Public  | Create a student account                 |
| POST   | `/auth/login`                  | Public  | Get a token                              |
| GET    | `/auth/me`                     | Any     | Current user                             |
| POST   | `/groups`                      | Student | Create a group                           |
| GET    | `/groups/me`                   | Student | My group and its members                 |
| POST   | `/groups/me/members`           | Student | Add a member by email or student ID      |
| DELETE | `/groups/me/members/:userId`   | Student | Remove a member, or leave                |
| GET    | `/groups`                      | Admin   | All groups, for the assign picker        |
| GET    | `/assignments`                 | Any     | Student: mine, with progress. Admin: all |
| GET    | `/assignments/:id`             | Any     | One assignment                           |
| POST   | `/assignments`                 | Admin   | Create                                   |
| PUT    | `/assignments/:id`             | Admin   | Edit                                     |
| POST   | `/assignments/:id/submission`  | Student | Confirm my submission                    |
| GET    | `/assignments/:id/submissions` | Admin   | Confirmations by group and student       |
| GET    | `/analytics`                   | Admin   | Summary counts and completion rates      |

"Any" means any logged-in user.

## Auth and Access Model

- Login returns a JWT holding the user's id and role, valid for 7 days.
- The frontend keeps it in `localStorage` and sends `Authorization: Bearer <token>`.
- `requireAuth` verifies the token. `requireRole("admin")` guards by role.
- Registration always creates a `student`; a role in the request is ignored.
- Hiding a page in React is for convenience. The backend makes the real decision.

## Invariants

1. Every protected route checks login and role on the server.
2. The acting user comes from the token, never from the request body.
3. All SQL values are parameters (`$1`), never joined into the string.
4. A student can never read or confirm an assignment that was not given to them.
5. `password_hash` never appears in a response.
6. Multi-table writes (group + creator, assignment + its groups) use a transaction.
7. Secrets live in `.env` files, which are never committed.
