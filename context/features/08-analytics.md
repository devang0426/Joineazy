# Feature 08 – Analytics (Professor)

## Goal

One page that answers: how is everyone doing?

## Backend

- `GET /analytics`
  - Totals: students, groups, assignments
  - Overall completion: confirmations made divided by confirmations expected
  - Completion for each assignment
  - Completion for each group

## Frontend

- Summary cards with the totals and overall completion
- Two horizontal bar charts, by assignment and by group, built with `ProgressBar`
- Groups are sorted lowest first, so those needing attention come first

## Rules

- Expected confirmations count only students who were given the assignment.
- Nothing expected shows "No data", not 0%.

## Done when

- [x] Numbers match a manual count of the seeded data
- [x] They agree with the tracking page
- [x] The page works with no assignments at all
