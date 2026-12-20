# Feature 07 – Submission Tracking (Professor)

## Goal

A professor can see who has and has not confirmed an assignment.

## Backend

- `GET /assignments/:id/submissions`: every expected student with their group and
  confirmation time, arranged by group

## Frontend

- Assignment page for professors with a switch between two views
  - **Groups:** a card per group with its progress bar and members
  - **Students:** a table with name, student ID, group, status and time
- A filter: All, Confirmed, Not confirmed

## Rules

- Only students who were given the assignment are listed.
- For "All students", those without a group appear under "No group".

## Done when

- [x] Counts match between the two views
- [x] A student's confirmation appears after a refresh
- [x] Late confirmations are marked
- [x] The table can be read on a phone
