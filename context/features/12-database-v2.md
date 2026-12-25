# Feature 12 – Database v2: Courses, Leaders and Submission Types

## Goal

The schema supports courses, groups with a leader inside each course, and
assignments that are submitted either by each student or by a group.

## Schema

- `users.role` is `student` or `professor` (was `admin`)
- `courses`: `id`, `code` (unique, like `CS301`), `title`, `professor_id` → users
- `enrollments`: `course_id`, `student_id`, primary key on both
- `groups`: add `course_id`; `created_by` becomes `leader_id`
- `group_members`: `group_id`, `user_id`, `course_id`
  - Primary key `(course_id, user_id)`: one group per student **per course**
  - `(group_id, course_id)` references `groups (id, course_id)` so the two cannot
    disagree
- `assignments`: add `course_id` and `type` (`individual` or `group`); drop
  `assigned_to` and the `assignment_groups` table. An assignment goes to every
  student enrolled in its course.
- `submissions`: `id`, `assignment_id`, `user_id` or `group_id` (exactly one is set),
  `acknowledged_by` → users, `acknowledged_at`
  - Unique on `(assignment_id, user_id)` and on `(assignment_id, group_id)`
- `expected_submissions` view: one row per enrolled student per assignment, with
  their group in that course and `acknowledged_at` taken from their own row
  (individual) or their group's row (group)

## Seed

- 2 professors, 4 courses (3 taught by Prof. Meera Rao), 8 students
- Every student is in 2–3 courses, with groups and leaders in each course
- In every course: at least one individual and one group assignment, some
  acknowledged, one overdue
- Demo logins keep working: `professor@joineazy.test`, `asha@joineazy.test` (Asha is a
  group leader)

## Rules

- `db:setup` drops and recreates everything, so Neon can be reset in one command.
- Existing demo data is thrown away; nothing real is in the database.

## Done when

- [x] `npm run db:setup` and `npm run db:seed` run cleanly against Neon
- [x] Inserting a second group membership for the same student in the same course fails
- [x] Inserting a submission with both or neither of `user_id` and `group_id` fails
- [x] One group acknowledgment shows as acknowledged for every member in the view
- [x] `architecture.md` shows the new tables and invariants
