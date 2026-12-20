# Feature 05 – Manage Assignments (Professor)

## Goal

A professor can create, view and edit assignments and choose who receives them.

## Backend

- `GET /assignments` and `GET /assignments/:id`, professor version
- `POST /assignments` and `PUT /assignments/:id`
- Fields: title, description, due date, OneDrive link, assigned to, group ids
- An assignment and its groups are saved in one transaction

## Frontend

- Assignment list with due date and who it is assigned to
- One form used for both create and edit
- Choice of "All students" or "Specific groups"; the second shows a group checklist

## Rules

- The link must be a valid `https` URL.
- "Specific groups" needs at least one group.
- Switching back to "All students" clears the chosen groups.
- Confirmations already made survive an edit.

## Done when

- [x] Create and edit work for both choices
- [x] The edit form opens with the saved values, including the local due time
- [x] Invalid input shows an error and saves nothing
- [x] A student calling create or edit gets a `403`
