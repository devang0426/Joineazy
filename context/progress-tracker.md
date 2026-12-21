# Progress Tracker

Update this file after every meaningful implementation change.

**Deadline: Tuesday, 22 December 2026, 10:00 PM**

## Links

- Live app: https://joineazy-psi.vercel.app
- Live API: https://backend-one-sand-32.vercel.app
- Repository: https://github.com/devang0426/Joineazy

## Current Phase

- The app is built, deployed and documented, with the new look and motion. Left: the
  demo video, PDF and form.

## Current Goal

- Record the demo video and submit the PDF through the Google Form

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
- 21 Dec: feature 11. Group progress blocks join and celebrate, analytics count up,
  tracking glides with Flip, new members slide in. Checked with reduced motion and at
  phone width.

## In Progress

- Feature 09: demo video, PDF and Google Form (Devang)

## Needed From Devang

- [x] Neon PostgreSQL connection string
- [x] GitHub repository: https://github.com/devang0426/Joineazy
- [x] Vercel projects for the frontend and backend
- [x] Vercel environment variables. Backend: `DATABASE_URL`, `JWT_SECRET`,
  `CLIENT_URL`. Frontend: `VITE_API_URL`, the backend address without `/api`
- [ ] Demo video, submission PDF and Google Form, on 22 Dec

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
- **Neon for PostgreSQL.** Nothing to install locally, and the deployed API can use
  the same service.

## Session Notes

- Windows 10, Node 22, no PostgreSQL installed locally.
- Start the app: `npm run dev` in `backend/` (port 5000) and in `frontend/` (port 5173).
- Demo logins are in `backend/src/db/seed.js`.
