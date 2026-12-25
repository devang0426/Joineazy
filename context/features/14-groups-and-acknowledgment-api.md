# Feature 14 – Groups per Course and Acknowledgment API

## Goal

Groups live inside a course with one leader. Students acknowledge individual work
themselves; for group work only the leader acknowledges, and it counts for everyone.

## Backend

Groups, all for a student enrolled in the course:

- `GET /courses/:id/group`: my group in this course, with leader and members, or
  `null`
- `POST /courses/:id/groups`: create a group; the creator becomes the leader
- `POST /courses/:id/group/members`: leader adds a student by email or student ID
- `DELETE /courses/:id/group/members/:userId`: leader removes a member, or a member
  leaves
- `GET /courses/:id/groups` (professor): every group with leader and members

Acknowledgment:

- `POST /assignments/:id/acknowledge` (replaces `/submission`)
  - Individual: saves a row for the student
  - Group: only the leader may call it; saves one row for the group with
    `acknowledged_by` set to the leader
- `GET /assignments/:id`, student version: adds `type`, `isLeader`, the group's
  members, and who acknowledged and when
- `GET /assignments/:id/submissions?status=`: optional filter by status, applied in
  SQL

## Rules

- Only students enrolled in the course can be added to its group, or `404`.
- A student already in a group in this course cannot join another (`409`).
- A non-leader acknowledging a group assignment gets `403` with "Only your group
  leader can acknowledge this".
- A student with no group cannot acknowledge a group assignment (`409`, "Join a group
  first").
- The leader cannot leave the group.
- Acknowledging twice keeps the first time and does not fail.
- Once a group has acknowledged, members cannot be added or removed in that course
  (keeps the record honest).

## Done when

- [ ] Leader acknowledges → every member's `GET /assignments/:id` shows acknowledged,
  by the leader
- [ ] Non-leader gets `403`; student without a group gets `409`
- [ ] The same student can lead a group in one course and be a member in another
- [ ] `?status=pending` returns only pending students
- [ ] `architecture.md` lists the new endpoints and rules
