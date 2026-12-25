# Progress Tracker

Update this file after every meaningful implementation change.

**Round 1 deadline: Tuesday, 22 December 2026, 10:00 PM (submitted)**

**Round 2 deadline: Saturday, 26 December 2026, 11:30 AM**

## Links

- Live app: https://joineazy-psi.vercel.app
- Live API: https://backend-one-sand-32.vercel.app
- Repository: https://github.com/devang0426/Joineazy

## Current Phase

- Round 1 is built, deployed and submitted. Round 2 (Task 2) adds courses, groups
  with leaders, individual and group assignments, and both dashboards.

## Current Goal

- Feature 18: Round 2 deploy and document

## Features

| #  | Feature                                                     | Target | Status      |
| -- | ----------------------------------------------------------- | ------ | ----------- |
| 01 | [Frontend setup](features/01-frontend-setup.md)             | 20 Dec | Done        |
| 02 | [Backend and database](features/02-backend-and-database.md) | 20 Dec | Done        |
| 03 | [Authentication](features/03-authentication.md)             | 20 Dec | Done        |
| 04 | [Groups](features/04-groups.md)                             | 21 Dec | Done        |
| 05 | [Manage assignments](features/05-manage-assignments.md)     | 21 Dec | Done        |
| 06 | [Student submissions](features/06-student-submissions.md)   | 21 Dec | Done        |
| 07 | [Submission tracking](features/07-submission-tracking.md)   | 21 Dec | Done        |
| 08 | [Analytics](features/08-analytics.md)                       | 22 Dec | Done        |
| 09 | [Deploy and document](features/09-deploy-and-document.md)   | 22 Dec | In progress |
| 10 | [New look](features/10-new-look.md)                         | 21 Dec | Done        |
| 11 | [Motion inside the app](features/11-in-app-motion.md)       | 21 Dec | Done        |

### Round 2

| #  | Feature                                                                      | Target | Status      |
| -- | ---------------------------------------------------------------------------- | ------ | ----------- |
| 12 | [Database v2](features/12-database-v2.md)                                    | 25 Dec | Done        |
| 13 | [Courses API and professor role](features/13-courses-api.md)                 | 25 Dec | Done        |
| 14 | [Groups and acknowledgment API](features/14-groups-and-acknowledgment-api.md) | 25 Dec | Done        |
| 15 | [Student dashboard](features/15-student-dashboard.md)                        | 25 Dec | Done        |
| 16 | [Professor dashboard](features/16-professor-dashboard.md)                    | 25 Dec | Done        |
| 17 | [Feedback and polish](features/17-feedback-and-polish.md)                    | 25 Dec | Done        |
| 18 | [Round 2 deploy and document](features/18-round2-deploy-and-document.md)     | 26 Dec | In progress |
| 19 | [Professors can make groups](features/19-professor-groups.md)                | 25 Dec | Done        |

## Completed

- 20 Dec: context files and feature specs written.
- 20 Dec: feature 01. React app, design tokens and six UI components, checked in
  Chrome at desktop and phone width.
- 20 Dec: feature 02. Express API with a health check, six tables and demo accounts
  on Neon.
- 20 Dec: feature 03. Register, login, token check, role check, navbar and protected
  pages.
- 20 Dec: feature 04. Create a group, add members by email or student ID, remove
  members and leave.
- 20 Dec: feature 05. Professors list, create and edit assignments, for all students
  or chosen groups.
- 20 Dec: feature 06. Students see their assignments, confirm in two steps and follow
  group progress.
- 20 Dec: feature 07. Professors see confirmations by group and by student, with a
  filter.
- 20 Dec: the live site works. Student and professor login checked in Chrome.
- 20 Dec: feature 08. Analytics page with totals and completion by assignment and group.
- 20 Dec: feature 09, code part. README, demo data, and the full flow checked on the
  live site in Chrome at phone and desktop size.

- 20 Dec: feature 10. New look and animated landing page, approved by Devang.
- 20 Dec: one-click demo login for student and professor, on the landing and login pages.
- 25 Dec: Round 2 feature specs (12 to 18) written.
- 25 Dec: feature 12. Courses, enrollments, groups with leaders per course,
  individual and group assignments, and one submissions table. Seeded and checked on
  the `round2` Neon branch; the live Round 1 site still uses the main branch.
- 25 Dec: feature 13. `admin` is now `professor`. `GET /courses` and `GET /courses/:id`
  for both roles, assignments belong to a course and have a type, and the type locks
  once anyone has acknowledged. Checked with real requests on `round2`. Groups,
  acknowledging, tracking and analytics still use the old tables until features 14
  and 16.
- 25 Dec: feature 14. Groups live inside a course with a leader. Only the leader
  acknowledges group work, and every member sees it. Members are fixed once a group
  has acknowledged. Tracking filters by status. Checked with real requests on
  `round2`, then reset and reseeded (one pending group assignment added to CS301).
  Analytics still uses the old columns until feature 16.
- 25 Dec: feature 15. Students start from a grid of course cards, open a course, see
  each assignment's type and status, and manage their group per course. The
  assignment page shows the leader's button, "Waiting for <leader>" for members and a
  join prompt for students without a group. Checked in headless Chrome at desktop,
  tablet and phone width with Asha, Rohan, Kabir and Isha. The professor pages stay
  broken until feature 16.
- 25 Dec: feature 16. Professor dashboard with totals and course cards, course page
  with assignments, students and groups, Individual or Group in the form (locked once
  acknowledged), status chips on tracking sent to the API, analytics per course, and
  `/admin` moved to `/professor`. Checked in headless Chrome at desktop and phone
  width; the dashboard, course cards and analytics agree.
- 25 Dec: feature 17. Field errors on login and register, show/hide password, button
  spinners, a shake on a wrong password, a short welcome, toasts, and an animated
  check when acknowledging. Checked in headless Chrome, keyboard only and with
  reduced motion.
- 25 Dec: feature 18, code part. README rewritten for Round 2 with screenshots, a GIF
  of a leader acknowledging, a component diagram, the new schema and the UI/UX
  choices. `round2` reset and reseeded, pushed to GitHub. The live API now uses
  `round2`; both roles checked on the live site in headless Chrome at desktop and
  phone width, with no console errors or sideways scrolling.
- 25 Dec: feature 19, asked for by Devang. A professor can make a group from
  students without one and choose its leader, on the course page's Groups tab.
  Checked with real requests and in headless Chrome on `round2`.
- 21 Dec: feature 11. Group progress blocks join and celebrate, analytics count up,
  tracking glides with Flip, new members slide in. Checked with reduced motion and at
  phone width.

## In Progress

- Feature 18: only the Google Form is left. Setup from a fresh clone has not been
  tried.

## Needed From Devang

- [x] Neon PostgreSQL connection string
- [x] GitHub repository: https://github.com/devang0426/Joineazy
- [x] Vercel projects for the frontend and backend
- [x] Vercel environment variables. Backend: `DATABASE_URL`, `JWT_SECRET`,
  `CLIENT_URL`. Frontend: `VITE_API_URL`, the backend address without `/api`
- [x] Round 1 demo video, submission PDF and Google Form
- [x] Backend Vercel `DATABASE_URL` set to the `round2` branch, then redeploy
- [x] Round 2 demo video (Google Vids, linked in the README) and `DevangSharma-Round2.pdf` on the Desktop
- [ ] Round 2 Google Form, by 26 Dec 11:30 AM

## Open Questions

- None.

## Architecture Decisions

- **One group per student, and each student confirms for themselves.** Agreed with
  Devang on 20 Dec.
- **Frontend and backend both on Vercel**, as two projects from one repository.
- **Plain SQL with `pg`, no ORM.** Six tables do not need one, and the queries are
  easy to explain.
- **Submissions are per student.** The brief asks for both group-wise and
  student-wise tracking. Storing one row per student gives us both.
- **Progress is calculated, not stored.** It cannot go out of date when members
  join or leave.
- **One view decides who gets what.** `expected_submissions` has a row for every
  student who should submit each assignment. Student pages and tracking both read it,
  so they cannot disagree.
- **Professors are seeded.** If sign-up offered the role, any student could become
  an admin.
- **Token in `localStorage`, not a cookie.** Frontend and backend are on different
  `vercel.app` domains, where browsers may block cookies. The trade-off is exposure
  to XSS, so we never render raw HTML.
- **Round 2 stays in the same repository on `main`**, so the commit history shows the
  prototype growing. 25 Dec.
- **Courses and enrollments are seeded**, with no screen to create them. Task 2 does
  not ask for one. 25 Dec.
- **One step: acknowledge.** A student submits on OneDrive, then acknowledges in the
  app. Statuses (acknowledged, late, pending, overdue) are calculated, not stored.
  25 Dec.
- **Group work is acknowledged once, by the leader,** as one row for the group. The
  `expected_submissions` view gives that time to every member. 25 Dec.
- **Every assignment goes to the whole course.** The type (individual or group)
  replaces choosing groups. 25 Dec.
- **Neon for PostgreSQL.** Nothing to install locally, and the deployed API can use
  the same service.

## Session Notes

- Windows 10, Node 22, no PostgreSQL installed locally.
- Start the app: `npm run dev` in `backend/` (port 5000) and in `frontend/` (port 5173).
- Demo logins are in `backend/src/db/seed.js`.
- Round 2 data is on the Neon branch `round2`. In `backend/.env` it is `DB_URL`, while
  the app reads `DATABASE_URL` (still the main branch locally; Vercel uses `round2`). The router's DNS
  (192.168.29.1) could not find Neon hosts on 25 Dec; public DNS could.
