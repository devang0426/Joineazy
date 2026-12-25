# Feature 13 – Courses API and Professor Role

## Goal

Both roles can list their courses and open one. Every `admin` in the code becomes
`professor`.

## Backend

- Rename the role: `requireRole("professor")` and the token's role value
- `GET /courses`
  - Student: courses they are enrolled in, each with professor name, assignment
    count and how many of those are acknowledged for them
  - Professor: courses they teach, each with student count, assignment count, and
    acknowledged vs expected submissions
- `GET /courses/:id`
  - Student: the course and its assignments, each with title, type, due date and
    the student's status
  - Professor: the course, its students, and its assignments, each with
    acknowledged / pending / overdue counts
- Assignment endpoints take a course:
  - `POST /assignments` body has `courseId` and `type` instead of `assignedTo` and
    `groupIds`
  - The professor must teach that course, or `403`
  - `PUT /assignments/:id` cannot change the course, and cannot change the type once
    anyone has acknowledged (`409`)
- `GET /assignments` (the old flat list) is removed; course pages use
  `GET /courses/:id`

## Statuses

Worked out in one place and returned by the API, never stored:

- `acknowledged`: acknowledged on or before the due date
- `late`: acknowledged after the due date
- `pending`: not acknowledged, due date not passed
- `overdue`: not acknowledged, due date passed

## Rules

- A student opening a course they are not enrolled in gets `404`.
- A professor opening a course they do not teach gets `404`.

## Done when

- [ ] Both roles get the right course list with correct counts, checked with real
  requests
- [ ] The `404` and `403` cases above are checked
- [ ] Login returns `role: "professor"` for the professor
- [ ] `architecture.md` lists the new endpoints
