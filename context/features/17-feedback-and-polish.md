# Feature 17 – Feedback and Polish

## Goal

Every action answers clearly: forms explain mistakes, buttons show work in progress,
and completing something feels finished.

## Build

- Login and register
  - Errors under each field, shown after leaving the field and on submit
  - Password show/hide toggle and a hint for the 8-character minimum
  - The button shows a spinner and is disabled while sending
  - A wrong password shakes the form once and shows the server's message
  - After login a short "Welcome back, <name>" before going to the role's home
- `Button` takes `loading`; used on every form and the acknowledge modal
- Acknowledging: the status badge turns into an animated checkmark, the progress bar
  fills to its new value, and for a group every member's row ticks in turn
- Course cards: progress bars grow from zero on first load
- Toasts for saved, added, removed and acknowledged actions

## Rules

- The same motion rules as feature 11: nothing blocks a click, nothing lasts longer
  than about a second, and reduced motion shows the final state at once.
- Errors are text plus an icon, never colour alone.

## Done when

- [x] Every form shows its loading state and field errors
- [x] The checkmark plays once on acknowledge and not on reload
- [x] Everything works with reduced motion turned on
- [x] Keyboard only: login, open a course, acknowledge
