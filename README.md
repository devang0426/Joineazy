# Joineazy – Courses, Groups & Assignment Acknowledgment

A role-based web app for coursework. Professors teach courses and post individual or
group assignments with a OneDrive link. Students see their courses, form a group in
each course, upload their work to OneDrive, and acknowledge it in the app. For group
work, the group leader acknowledges once for everyone. Professors follow every course
from one dashboard.

- **Live app:** https://joineazy-psi.vercel.app
- **Live API:** https://backend-one-sand-32.vercel.app/api/health
- **Demo video:** https://docs.google.com/videos/d/1t4F48GRypOXydAVCPM7aqZl4cnyDQV6NR_yaYzkf9qs/play?usp=sharing
  (the full flow for a group leader, a member, a student without a group and the
  professor, then how it is built. A copy is in
  [docs/demo/joineazy-round2-demo.webm](docs/demo/joineazy-round2-demo.webm))

![A group leader acknowledges a group assignment for the whole team](docs/screenshots/leader-acknowledges.gif)

### Demo accounts

The landing page and the login page have buttons that log you in as the demo student
or the demo professor with one click. To log in by hand, every account uses the
password `password123`.

| Role      | Email                     | Good for trying                                                    |
| --------- | ------------------------- | ------------------------------------------------------------------ |
| Professor | `professor@joineazy.test` | Prof. Meera Rao: dashboard, three courses, tracking, analytics     |
| Professor | `arjun@joineazy.test`     | Prof. Arjun Mehta: a second professor who only sees MA201          |
| Student   | `neha@joineazy.test`      | Leader of Team Beta in CS301, with a group assignment to acknowledge |
| Student   | `rohan@joineazy.test`     | Member of Team Alpha, waiting for the leader (Asha) to acknowledge |
| Student   | `asha@joineazy.test`      | Leader of Team Alpha: add and remove members                       |
| Student   | `kabir@joineazy.test`     | Enrolled in CS301 but in no group yet: start one                   |

New accounts made in the app are always students, and they start with no courses
(see [limitations](#known-limitations-and-trade-offs)).

## Contents

- [What is new in Round 2](#what-is-new-in-round-2)
- [Screenshots](#screenshots)
- [UI/UX design choices](#uiux-design-choices)
- [Setup and run](#setup-and-run)
- [Component structure](#component-structure)
- [Database schema](#database-schema)
- [API endpoints](#api-endpoints)
- [Key design decisions](#key-design-decisions)
- [Known limitations and trade-offs](#known-limitations-and-trade-offs)
- [How it was tested](#how-it-was-tested)
- [Deployment](#deployment)

## What is new in Round 2

| Area            | Round 1                                | Round 2                                                                  |
| --------------- | -------------------------------------- | ------------------------------------------------------------------------ |
| Structure       | One flat list of assignments           | Courses, each with a professor, enrolled students, groups and assignments |
| Groups          | One group per student, made by a "creator" | One group per student **in each course**, with a **leader**, made by a student or the professor |
| Assignment type | Given to everyone or to chosen groups  | **Individual** or **Group**, given to everyone in the course             |
| Acknowledgment  | Each student confirms for themselves   | Individual: each student. Group: **only the leader, once for the group** |
| Statuses        | Confirmed, late, not yet               | **Acknowledged, Late, Pending, Overdue**, with icons                      |
| Student home    | Assignment list                        | Course cards with progress and what is due next                          |
| Professor home  | Assignment list                        | Dashboard of courses, course pages with tabs, filters on tracking        |
| Roles           | `student`, `admin`                     | `student`, `professor`                                                   |

**Students** register and log in, see their courses, open a course to see its
assignments, start a group in a course and add classmates by email or student ID,
open the OneDrive link, and acknowledge in two steps. Group members see who leads the
group and whether the leader has acknowledged.

**Professors** see a dashboard of the courses they teach, open a course to see its
assignments, students and groups, create and edit assignments in a course, put
students who have no group yet into a new group and choose its leader, track
acknowledgments by student or by group with status filters, and see analytics for
one course or all of them.

The brief leaves some behaviour open. These are the rules the app follows:

- Courses and enrollments come from the seed. There is no screen to create them.
- Every assignment goes to the whole course. Its type decides who acknowledges.
- A student is in at most one group per course. A group is started either by a
  student, who then leads it, or by the professor, who picks the members and the
  leader from students without a group. Either way, only the leader adds or removes
  members afterwards, and the leader cannot leave.
- Group work is acknowledged once by the leader and counts for every member.
  Members without a group cannot acknowledge group work, and the page tells them so.
- Once a group has acknowledged anything, its members are fixed, so the record of
  who it counted for cannot change.
- Acknowledging after the due date is allowed and shown as "Late". It cannot be undone.
- Once anything is acknowledged, a professor can still edit an assignment but can no
  longer change its type.

## Screenshots

**Landing page** and **login with field errors**

| Landing                                              | Login                                                           |
| ---------------------------------------------------- | --------------------------------------------------------------- |
| ![Landing page](docs/screenshots/01-landing.png)     | ![Login with errors](docs/screenshots/02-login-validation.png) |

**Student: courses, a course, and the group page**

| My courses                                                  | A course                                                   |
| ----------------------------------------------------------- | ---------------------------------------------------------- |
| ![Student courses](docs/screenshots/03-student-courses.png) | ![Student course page](docs/screenshots/04-student-course.png) |

| My group                                         |
| ------------------------------------------------ |
| ![My group page](docs/screenshots/07-my-group.png) |

**A group assignment, as the leader and as a member**

| Leader: can acknowledge for the group                          | Member: waiting for the leader                                        |
| -------------------------------------------------------------- | --------------------------------------------------------------------- |
| ![Leader view](docs/screenshots/05-assignment-leader.png)      | ![Member view](docs/screenshots/06-assignment-member-waiting.png)     |

**Professor: dashboard, course page, new assignment and new group**

| Dashboard                                                         | Course page                                                     |
| ----------------------------------------------------------------- | --------------------------------------------------------------- |
| ![Professor dashboard](docs/screenshots/08-professor-dashboard.png) | ![Professor course page](docs/screenshots/09-professor-course.png) |

| New assignment                                                 | New group: pick students without a group, then the leader                     |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| ![New assignment form](docs/screenshots/12-new-assignment.png) | ![New group form](docs/screenshots/15-professor-new-group.png)                |

**Professor: tracking with the Overdue filter, and analytics**

| Tracking                                                   | Analytics                                         |
| ---------------------------------------------------------- | ------------------------------------------------- |
| ![Tracking filtered to overdue](docs/screenshots/10-tracking-filter.png) | ![Analytics](docs/screenshots/11-analytics.png) |

**On a phone**

| Courses                                                    | Assignment                                                     |
| ---------------------------------------------------------- | -------------------------------------------------------------- |
| <img src="docs/screenshots/13-phone-courses.png" alt="Courses on a phone" width="300"> | <img src="docs/screenshots/14-phone-assignment.png" alt="Assignment on a phone" width="300"> |

## UI/UX design choices

- **Course-first navigation.** Students and professors think in courses, so both
  start there. Every page below a course has breadcrumbs (`Courses › CS301 ›
  Normalisation case study`) so nobody loses their place, and old Round 1 links
  redirect to the new pages.
- **Statuses read the same everywhere.** Acknowledged, Late, Pending and Overdue each
  have one colour **and** one icon, so they still read in greyscale or for colour-blind
  users. The status is calculated in one database view, so a badge can never disagree
  with a count.
- **The page says who has to act.** On group work the leader sees the button and how
  many people it counts for. A member sees "Waiting for Asha to acknowledge", then
  "Asha acknowledged for Team Alpha" with the time. A student without a group is pointed to the
  group page. Nobody gets a button that would only return an error.
- **Two steps for anything final.** Acknowledging opens a dialog that says what it
  covers ("This acknowledges for all 2 members of Team Beta") and that it cannot be
  undone. The dialog traps focus and closes with Escape.
- **Motion answers what the person did.** The landing page is the one big animation.
  Inside the app, things move only after an action: a checkmark draws in on
  acknowledge, the member rows tick over one by one, the group's blocks close up,
  a toast confirms, a wrong password shakes the form. Nothing moves on a plain reload,
  and nothing makes the user wait.
- **Forms explain themselves.** Each field shows its own error under it, with an icon,
  as soon as the form is sent. Buttons show a spinner while they work and cannot be
  pressed twice. The password field has a show/hide toggle.
- **Loading and errors look like the page.** Skeleton cards keep the layout steady
  while data loads. A failed load says what went wrong and offers "Try again" and
  "Back to home".
- **Built for phones too.** Card grids go from three columns to two to one. Wide
  tables scroll sideways inside their card, and tabs and filters wrap onto a second
  line instead of squashing. The page itself never scrolls sideways at phone width.
- **Accessible by default.** Real buttons and links, visible focus rings, labels on
  every field, `aria-busy` while loading, and `prefers-reduced-motion` turns every
  animation into its final state.
- **One visual idea: blocks joining together.** Each student is a block, and a group's
  blocks close up into one piece when everyone is done. The same idea runs through the
  logo, the landing page and group progress.

## Setup and run

You need Node.js 22 or newer and a PostgreSQL database. A free one from
[neon.tech](https://neon.tech) works.

**1. Backend**

```bash
cd backend
npm install
cp .env.example .env      # then fill in the values below
npm run db:setup          # drops everything and creates the tables again
npm run db:seed           # adds the demo courses, accounts, groups and assignments
npm run dev               # http://localhost:5000
```

| Variable       | Meaning                                                    |
| -------------- | ---------------------------------------------------------- |
| `DATABASE_URL` | PostgreSQL connection string (Neon: use the pooled one)    |
| `JWT_SECRET`   | Any long random text, used to sign login tokens            |
| `CLIENT_URL`   | Frontend address allowed to call the API                   |
| `PORT`         | Local port. Not needed on Vercel                           |

`db:setup` resets the database, so do not run it against data you want to keep.
`db:seed` refuses to run if there are already users. To start over, run both again.

**2. Frontend**, in a second terminal

```bash
cd frontend
npm install
npm run dev               # http://localhost:5173
```

The frontend calls `http://localhost:5000` by default. To use another backend, set
`VITE_API_URL` to its address, without `/api`.

## Component structure

How a page reaches the database. Each layer only talks to the one next to it.

```mermaid
flowchart TD
  App["App.jsx: routes, ProtectedRoute, Layout"]

  subgraph Pages["frontend/src/pages"]
    Auth["auth/: Login, Register"]
    Student["student/: Courses, CourseDetails, MyGroup, AssignmentDetails"]
    Professor["professor/: Dashboard, CourseOverview, AssignmentTracking, EditAssignment, Analytics"]
  end

  subgraph Components["frontend/src/components"]
    Courses["courses/: CourseCard, TeachingCourseCard, CourseAssignmentList, CourseStudentTable, CourseGroupList"]
    Assign["assignments/: AssignmentCard, AcknowledgePanel, Acknowledge, MemberList, GroupProgress, GroupsView, StudentsView, AssignmentForm"]
    Groups["groups/: CreateGroup, AddMember, GroupDetails"]
    Charts["analytics/: StatCard, CompletionChart"]
    UI["ui/: Button, Input, Badge, Tag, Modal, Breadcrumbs, Toaster, StatusPop, SkeletonCards, LoadError ..."]
  end

  Hooks["hooks/: useLoad, useFieldErrors · context/: AuthContext"]
  Api["src/api/: client, auth, courses, groups, assignments, analytics"]

  subgraph Backend["backend/src"]
    Routes["routes/: auth, courses, groups, assignments, analytics"]
    MW["middleware/: requireAuth, requireRole, validate, errorHandler"]
    Ctrl["controllers/: product rules"]
    Q["queries/: all SQL"]
  end

  DB[("PostgreSQL: tables + expected_submissions view")]

  App --> Pages
  Pages --> Components
  Courses --> UI
  Assign --> UI
  Groups --> UI
  Pages --> Hooks
  Pages --> Api
  Components --> Api
  Api -- "JSON + Bearer token" --> Routes
  Routes --> MW --> Ctrl --> Q -- "parameterised SQL" --> DB
```

What happens when a group leader acknowledges:

1. The button on [AcknowledgePanel.jsx](frontend/src/components/assignments/AcknowledgePanel.jsx)
   only opens the dialog in [Acknowledge.jsx](frontend/src/components/assignments/Acknowledge.jsx).
   The second button calls `acknowledge(id)` in
   [api/assignments.js](frontend/src/api/assignments.js), which adds the token.
2. Express matches `POST /api/assignments/:id/acknowledge`
   ([assignments.routes.js](backend/src/routes/assignments.routes.js)).
   `requireAuth` checks the token, then `requireRole("student")` checks the role.
3. The controller loads the assignment through the `expected_submissions` view, so a
   student outside the course gets 404. For group work it answers 409 if the student
   has no group and 403 if they are not the leader
   ([assignments.controller.js](backend/src/controllers/assignments.controller.js)).
4. The query inserts one row for the group, with `acknowledged_by` set to the leader,
   and `ON CONFLICT DO NOTHING` keeps the first time
   ([submissions.queries.js](backend/src/queries/submissions.queries.js)).
5. The view now shows that row for every member. The updated assignment is sent back
   and React swaps it in: the checkmark draws, the members tick over, and a toast
   says "Acknowledged for Team Beta". The other members see it on their next visit.

## Database schema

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

  users {
    int id PK
    text name
    text email UK
    text student_id UK "null for professors"
    text password_hash
    text role "student or professor"
    timestamptz created_at
  }
  courses {
    int id PK
    text code UK
    text title
    int professor_id FK
    timestamptz created_at
  }
  enrollments {
    int course_id PK, FK
    int student_id PK, FK
    timestamptz enrolled_at
  }
  groups {
    int id PK
    int course_id FK
    text name
    int leader_id FK "with course_id, to enrollments"
    timestamptz created_at
  }
  group_members {
    int course_id PK, FK
    int user_id PK, FK
    int group_id FK
    timestamptz joined_at
  }
  assignments {
    int id PK
    int course_id FK
    text title
    text description
    timestamptz due_date
    text onedrive_link
    text type "individual or group"
    int created_by FK
    timestamptz created_at
  }
  submissions {
    int id PK
    int assignment_id FK
    int user_id FK "set for individual work"
    int group_id FK "set for group work"
    int acknowledged_by FK
    timestamptz acknowledged_at
  }
```

The rules the database itself enforces:

- **One group per student in each course:** the primary key of `group_members` is
  `(course_id, user_id)`.
- **Members and leaders are enrolled:** `group_members` points at
  `groups (id, course_id)` and at `enrollments`, and `groups` points at
  `enrollments (course_id, leader_id)`. A student from another course cannot be added,
  even by a bug in the API.
- **Every acknowledgment has exactly one owner:** a student for individual work or a
  group for group work, enforced with `CHECK (num_nonnulls(user_id, group_id) = 1)`.
  Unique keys on `(assignment_id, user_id)` and `(assignment_id, group_id)` make a
  double acknowledgment impossible.
- **Statuses are calculated, never stored.** The view `expected_submissions` has one
  row for every enrolled student and every assignment in their course, with their
  group, who acknowledged and when, and the status: `acknowledged`, `late`, `pending`
  or `overdue`. For group work it takes the group's row, so the leader's
  acknowledgment counts for every member. Access checks, student pages, tracking and
  analytics all read from it.

The full definition is in [backend/src/db/schema.sql](backend/src/db/schema.sql).

## API endpoints

All paths start with `/api`. Protected endpoints need `Authorization: Bearer <token>`.
Errors always look like `{ "error": "A message for the user" }`. "Any" means any
logged-in user.

| Method | Path                                 | Access    | Purpose                                                                       |
| ------ | ------------------------------------ | --------- | ----------------------------------------------------------------------------- |
| GET    | `/health`                            | Public    | Check that the API and database are up                                        |
| POST   | `/auth/register`                     | Public    | Create a student account                                                      |
| POST   | `/auth/login`                        | Public    | Log in and get a token                                                        |
| GET    | `/auth/me`                           | Any       | Current user                                                                  |
| GET    | `/courses`                           | Any       | Student: enrolled courses. Professor: courses taught. Both with counts        |
| GET    | `/courses/:id`                       | Any       | A course with its assignments; professors also get its students               |
| GET    | `/courses/:id/group`                 | Student   | My group in this course, with leader and members, or `null`                   |
| POST   | `/courses/:id/groups`                | Student   | Start a group; I become its leader                                            |
| POST   | `/courses/:id/groups`                | Professor | Make a group from enrolled students without one, with a chosen leader         |
| POST   | `/courses/:id/group/members`         | Student   | Leader adds an enrolled student by email or student ID                        |
| DELETE | `/courses/:id/group/members/:userId` | Student   | Leader removes a member, or a member leaves                                   |
| GET    | `/courses/:id/groups`                | Professor | Every group in my course, with leader, members and whether it acknowledged    |
| GET    | `/assignments/:id`                   | Any       | One assignment in my courses. Students also get status, group, leader, members |
| POST   | `/assignments`                       | Professor | Create an assignment in a course I teach                                      |
| PUT    | `/assignments/:id`                   | Professor | Edit; the course is fixed, the type is locked once acknowledged               |
| POST   | `/assignments/:id/acknowledge`       | Student   | Individual: for me. Group: leader only, for the whole group                   |
| GET    | `/assignments/:id/submissions`       | Professor | Every expected student with status; `?status=` filters                        |
| GET    | `/analytics`                         | Professor | Counts and completion for my courses; `?courseId=` picks one                  |

A course or assignment outside your own courses returns `404`, so nobody can tell it
exists. Breaking a group or acknowledgment rule returns `403` or `409` with a message
the page shows as it is.

<details>
<summary>Request bodies</summary>

```jsonc
// POST /auth/register
{ "name": "Asha Verma", "email": "asha@example.com", "studentId": "S101", "password": "at least 8 characters" }

// POST /auth/login
{ "email": "asha@example.com", "password": "..." }

// POST /courses/:id/groups, as a student
{ "name": "Team Alpha" }

// POST /courses/:id/groups, as a professor (the leader is also a member)
{ "name": "Team Gamma", "leaderId": 8, "memberIds": [7] }

// POST /courses/:id/group/members
{ "emailOrId": "S102" }

// POST /assignments (PUT /assignments/:id takes the same fields without courseId)
{
  "courseId": 1,
  "title": "Normalisation case study",
  "description": "Take the given order table to third normal form.",
  "dueDate": "2026-12-29T07:42:00.000Z",
  "onedriveLink": "https://onedrive.live.com/...",
  "type": "group"
}

// GET /assignments/:id/submissions?status=overdue
// status is one of: acknowledged, late, pending, overdue
```

</details>

## Key design decisions

- **One acknowledgment row for a group, not one per member.** The brief says the
  leader acknowledges for the group, so the database stores exactly that: one row,
  owned by the group, with `acknowledged_by` set to the leader. The view spreads it
  to every member, so per-student tracking still works.
- **Composite foreign keys instead of checks in code.** Tying `group_members` and
  `groups` to `enrollments` means "only enrolled students can be in a group" holds
  even if a controller forgets to check.
- **One view decides who gets what and their status.** Access checks and statistics
  use the same rule, so the pages cannot disagree with each other.
- **Members are fixed after a group acknowledges.** Otherwise someone could join after
  the leader acknowledged and look as if they had taken part.
- **One acknowledge step.** The brief mentions both submitting and acknowledging. The
  work itself is submitted in OneDrive, so the app records one final acknowledgment
  instead of two states that would mean the same thing.
- **Plain SQL instead of an ORM.** Seven tables and one view do not need one, and each
  query can be read directly.
- **Professors cannot sign up.** Registration always creates a student, so nobody can
  give themselves professor access.
- **The backend makes every access decision.** Hiding pages in React is only for
  convenience.
- **The token is kept in `localStorage`.** The two sites are on different domains,
  where browsers may block cookies. The trade-off is exposure to XSS, so the app
  never renders raw HTML.

## Known limitations and trade-offs

- **Courses and enrollments come from the seed.** There is no screen to create a
  course or enroll a student, so a newly registered student sees no courses until one
  is added in the database.
- **Acknowledgments cannot be undone**, and the dialog says so before saving.
- **Files stay in OneDrive.** The app stores the link and the acknowledgment, not the
  work itself, as the brief asks.
- **Other members see a leader's acknowledgment on their next page load**, not live.
- **Tokens last seven days and cannot be revoked early.** That keeps the backend
  stateless. A real product would add short-lived tokens with refresh.
- **The demo accounts are shared.** Anyone using the live demo sees what others
  changed. `npm run db:setup` followed by `npm run db:seed` restores the demo data.

## How it was tested

Each feature was checked against the "Done when" list in its spec in
[context/features/](context/features/):

- **Schema:** inserts that must fail do fail: a second group for a student in one
  course, a member or leader not enrolled in the course, a submission with both or
  neither owner, a double acknowledgment, the old `admin` role.
- **API:** every endpoint with the right and wrong role, courses and assignments
  outside the user's own (404), a member acknowledging group work (403), a student
  with no group (409), acknowledging twice, changing the type after an
  acknowledgment (409), the `?status=` filter and bad filter values (400).
- **Counts:** the dashboard, course cards and analytics were checked against
  `expected_submissions` by hand after each change.
- **Browser:** scripted runs in Chromium at desktop and phone width for both roles,
  looking for console errors and horizontal overflow; keyboard-only use of the login
  and the acknowledge dialog; and the animations with reduced motion turned on.

These scripts were run by hand while building and are not in the repository yet.

## Deployment

- **Two Vercel projects from one repository**, with root directories `frontend` and
  `backend`. Every push to `main` deploys both.
- **Express runs as a Vercel function.** `app.js` exports the app for Vercel, and
  `server.js` starts it locally.
- **Neon hosts PostgreSQL**, using the pooled connection string because serverless
  functions open many short connections. Round 2 uses its own Neon branch, so the
  Round 1 data was left untouched.
- **`frontend/vercel.json` sends every URL to `index.html`**, so refreshing a page such
  as `/courses/1` works.
- **CORS allows only the frontend's address**, set with `CLIENT_URL`.

## Possible next steps

- Screens for professors to create courses and enroll students
- Automated API and browser tests, run on every push
- Live updates, so members see the leader's acknowledgment without reloading
- Invitations that a student can accept or decline, and email reminders before a due
  date
