# Code Standards

## General

The main goal: **someone new should understand a file in one read.**

- Write the simplest code that meets the spec. Less code is better.
- One file, one job. Past about 150 lines, look for a natural split.
- Use full, plain names: `confirmedCount`, not `cnt`.
- Return early instead of nesting `if` blocks.
- Extract a helper when code repeats a third time, not before.
- Comment on **why**, not what. Most code needs no comment.
- No unused code, commented-out code or leftover `console.log`.
- Add a package only if writing it ourselves would be clearly worse.

## JavaScript

- ES modules, `const` by default, `async/await` rather than `.then()` chains.
- Named exports, except React pages and components, which use a default export.
- camelCase in JavaScript, snake_case in SQL. Queries rename with `AS`.

## React

- Function components and hooks only.
- Pages load data and hold state. Components receive props and display them.
- Every page that loads data handles loading, error and empty states.
- Context is used for the logged-in user only. No state management library.
- Never call `fetch` in a component; use a function from `src/api/`.

## Styling

- Tailwind classes only, using the tokens in `ui-context.md`.
- No hardcoded hex values and no inline styles, except a progress bar's width.
- Design for phones first, then add `md:` and `lg:`.
- Reuse `components/ui/` before writing new markup.

## API Routes

- Order is always: login -> role -> validation -> controller.
- Controllers stay short: call queries, apply the rule, respond.
- Success returns the data as JSON. Errors always look like this:
  `{ "error": "You are already in a group" }`
- Error messages are written for the user, because the UI shows them as they are.

| Status | When                                        |
| ------ | ------------------------------------------- |
| 200    | Read or updated                             |
| 201    | Created                                     |
| 400    | Invalid input                               |
| 401    | Not logged in, or wrong credentials         |
| 403    | Logged in, but not allowed                  |
| 404    | Does not exist, or not visible to this user |
| 409    | Conflict, such as an email already in use   |

Express 5 forwards errors from async handlers, so controllers need `try/catch`
only when they treat a specific error differently.

## Data and Storage

- SQL lives in `queries/`, one file per resource, one function per query.
- Let database constraints protect the rules; turn violations into a `409`.
- Dates are stored as `TIMESTAMPTZ` and formatted only in the frontend.

## File Organization

```
backend/src/
  routes/         groups.routes.js
  controllers/    groups.controller.js
  queries/        groups.queries.js
  middleware/     auth.js, validate.js, errorHandler.js
  db/             pool.js, schema.sql, setup.js, seed.js
  app.js          Express app
  server.js       starts the app

frontend/src/
  api/            one file per resource, plus client.js
  components/ui/  Button, Input, Card, Badge, Modal, ProgressBar, ErrorMessage,
                  ButtonGroup
  components/blocks/       the animated blocks and their formations
  components/groups/       parts of the My group page
  components/assignments/  parts of the assignment pages
  components/analytics/    parts of the Analytics page
  components/     shared pieces such as Layout and ProtectedRoute
  context/        AuthContext.jsx
  hooks/          useAction.js for forms and buttons, useLoad.js for page data,
                  useAnimateAdded.js to animate items that just appeared
  utils/          dates.js, status.js
  pages/          auth/, student/, professor/
  index.css       Tailwind import and design tokens
```
