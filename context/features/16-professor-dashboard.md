# Feature 16 – Professor Dashboard and Course Management

## Goal

A professor starts from the courses they teach, sees how each is doing at a glance,
and manages assignments inside a course.

## Frontend

- `/professor` (professor home): summary tiles (courses, students, assignments,
  overall acknowledgment rate), then a grid of course cards. Each card: code, title,
  student count, assignment count, a progress bar of acknowledged vs expected, and a
  red badge if anything is overdue.
- `/professor/courses/:id`: tabs
  - **Assignments:** each with type badge, due date and a stacked bar of
    acknowledged / late / pending / overdue. "New assignment" button.
  - **Students:** name, student ID, group, and how many assignments they have
    acknowledged
  - **Groups:** each group with its leader and members
- Assignment form: course is fixed by where you came from; "Individual" or "Group"
  replaces "All students / chosen groups". Type is locked once anyone has
  acknowledged, with a note saying why.
- `/professor/assignments/:id`: the tracking page from feature 07, with filter
  chips for the four statuses (counts on each), sent to the API as `?status=`
- Analytics page counts only the professor's own courses, with a course filter
- Routes move from `/admin/...` to `/professor/...`; old ones redirect

## Rules

- For group assignments, the Groups view shows who acknowledged and when; the
  Students view shows every member as acknowledged.
- Numbers on the dashboard match the course page and the tracking page.

## Done when

- [ ] Dashboard counts match the seed data
- [ ] Creating a group assignment in a course shows it to that course's students only
- [ ] Each status filter shows the right students and the count on its chip
- [ ] The type lock is checked
- [ ] Every page works at phone width
