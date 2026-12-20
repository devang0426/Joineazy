# Feature 06 – Student Submissions

## Goal

A student sees their assignments, confirms submission and follows group progress.

## Backend

- `GET /assignments` and `GET /assignments/:id`, student version: only assignments
  for everyone or for the student's group, each with the student's own confirmation
  and the group's confirmed and total counts
- `POST /assignments/:id/submission`

## Frontend

- Assignment cards: title, due date, status badge, group progress bar
- Assignment page: description, "Open OneDrive" link in a new tab, and each
  member's status
- Two-step confirmation:
  1. "Yes, I have submitted" opens a modal
  2. "Confirm submission" saves it. The modal says this cannot be undone.

## Rules

- Confirming twice keeps the first time and does not fail.
- An assignment not given to the student returns a `404`.
- A student without a group sees no progress bar.

## Done when

- [ ] A student never sees another group's assignment, even by typing its URL
- [ ] Cancelling the modal saves nothing
- [ ] Confirming updates the badge and progress bar without a page refresh
- [ ] The group shows "Completed" once every member has confirmed
- [ ] Confirming after the due date shows "Late"
