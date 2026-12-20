# UI Context

## Theme

Light only. A calm, tidy workspace: pale grey page, white cards, thin borders and
one blue accent. Colour carries meaning, so blue is for actions, and green, amber
and red are for status only. No gradients and no decorative shadows.

## Colors

Defined once in `frontend/src/index.css` inside Tailwind's `@theme` block.
Tailwind turns `--color-accent` into `bg-accent`, `text-accent`, `border-accent`.

| Role            | CSS Variable           | Value     | Example class     |
| --------------- | ---------------------- | --------- | ----------------- |
| Page background | `--color-page`         | `#F5F7FA` | `bg-page`         |
| Surface         | `--color-surface`      | `#FFFFFF` | `bg-surface`      |
| Primary text    | `--color-ink`          | `#17202E` | `text-ink`        |
| Muted text      | `--color-muted`        | `#5B6676` | `text-muted`      |
| Border          | `--color-line`         | `#DDE2E9` | `border-line`     |
| Primary accent  | `--color-accent`       | `#2F4FD0` | `bg-accent`       |
| Accent, hover   | `--color-accent-dark`  | `#243EA8` | `bg-accent-dark`  |
| Accent, tint    | `--color-accent-soft`  | `#E9EDFC` | `bg-accent-soft`  |
| Success         | `--color-success`      | `#1B7F4B` | `text-success`    |
| Success, tint   | `--color-success-soft` | `#E3F4EA` | `bg-success-soft` |
| Warning         | `--color-warning`      | `#955200` | `text-warning`    |
| Warning, tint   | `--color-warning-soft` | `#FCF0DC` | `bg-warning-soft` |
| Error           | `--color-error`        | `#C0362C` | `text-error`      |
| Error, tint     | `--color-error-soft`   | `#FBE9E7` | `bg-error-soft`   |

## Status Badges

| Status    | Meaning                                  | Colour  |
| --------- | ---------------------------------------- | ------- |
| Pending   | Not confirmed, still before the due date | Accent  |
| Overdue   | Not confirmed, due date has passed       | Error   |
| Submitted | Confirmed on time                        | Success |
| Late      | Confirmed after the due date             | Warning |
| Completed | Every member of the group has confirmed  | Success |

A badge always shows its word. Colour is never the only signal.

## Typography

| Role    | Font                                     | Variable      |
| ------- | ---------------------------------------- | ------------- |
| UI text | Figtree (`@fontsource-variable/figtree`) | `--font-sans` |

- Page title: `text-2xl font-semibold`
- Card title: `text-lg font-semibold`
- Body: `text-base`. Secondary text: `text-sm text-muted`
- Sentence case everywhere.

## Border Radius

| Context               | Class          |
| --------------------- | -------------- |
| Buttons, inputs       | `rounded-md`   |
| Cards, panels         | `rounded-lg`   |
| Modals                | `rounded-xl`   |
| Badges, progress bars | `rounded-full` |

## Component Library

None. We write a few small components in `components/ui/`:
Button, Input, Card, Badge, Modal, ProgressBar, ErrorMessage, ButtonGroup.

## Layout Patterns

- **Navbar:** white top bar with a bottom border: app name, links for the role,
  user name, log out. On phones the links move to a second row.
- **Page:** centred column, `max-w-5xl`, with a title and at most one main action.
- **Assignment list:** cards, one column on phones and two from `md:`.
- **Tracking:** one card per group with a progress bar, then its members.
- **Forms:** one column, label above the input, error text below it.
- **Modals:** centred over a dimmed page. Used only for the submission confirmation.
- **Login and register:** a single centred card.

## Interaction

- Buttons say what they do: "Create group", "Save changes", not "Submit".
- A button is disabled while its request is running.
- Empty states say what to do next: "No group yet. Create one to get started."
- Every control is reachable by keyboard with a visible focus ring.

## Icons

Lucide React, `h-4 w-4` inline and `h-5 w-5` in buttons. Use one only where it
helps someone scan, and always beside text.
