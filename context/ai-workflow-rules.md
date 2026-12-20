# AI Workflow Rules

## Approach

Build one feature at a time from the specs in `context/features/`. The context
files define what to build, how to build it and where we are. Follow them; do not
invent behaviour.

Read at the start of a session:

1. `progress-tracker.md` — where we are
2. The current feature file — what to build now
3. `architecture.md` and `code-standards.md` — how to build it
4. `ui-context.md` — when the feature has screens

## The Loop for Each Feature

1. Read the spec and settle anything unclear.
2. Build the backend part and check it with real requests.
3. Build the frontend part and check it in the browser.
4. Go through the spec's "Done when" list.
5. Update `progress-tracker.md`.
6. Explain to Devang, briefly, what was built and why.
7. Commit once Devang is happy, then move on.

## Scoping Rules

- Work on one feature at a time, in number order.
- Build only what the spec lists. No extras "while we are here".
- Prefer small steps that can be checked over large changes.
- Keep the code short and readable. Devang has to explain all of it in an interview.

## When to Split Work

Split a step if it combines:

- A database change and a new screen
- API routes for unrelated resources
- Anything not clearly defined in the context files

If it cannot be checked end to end quickly, it is too big.

## Handling Missing Requirements

- Do not invent product behaviour.
- If something is ambiguous, settle it in the right context file first.
- If it needs Devang's decision, add it to Open Questions in `progress-tracker.md`
  and ask.

## Git

- Small commits with clear messages, such as `feat: add group creation`.
- At least one commit per feature. Commit history is part of the evaluation.
- Push only when Devang asks.

## Protected Files

Do not modify these unless explicitly told to:

- `.env` files (keep `.env.example` up to date instead)
- `node_modules/` and lock files, except through npm

## Keeping Docs in Sync

| Change                      | Update                |
| --------------------------- | --------------------- |
| Table, endpoint or boundary | `architecture.md`     |
| Convention                  | `code-standards.md`   |
| Colour, component or layout | `ui-context.md`       |
| Product behaviour or scope  | `project-overview.md` |
| Anything finished           | `progress-tracker.md` |

## Before Moving to the Next Feature

1. Every "Done when" item has actually been checked.
2. No invariant in `architecture.md` is broken.
3. `npm run build` passes in `frontend/` and the backend starts cleanly.
4. `progress-tracker.md` is up to date.
