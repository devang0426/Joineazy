# UI Context

## Theme

Building blocks on a chalkboard. Nine simple shapes, each one a student, join into
pictures of what the app does. Chalkboard green and bright block colours carry the
landing page, login and header. Inside the app everything else stays calm: white
cards on a pale green page, with large bold titles.

Light only. No gradients and no shadows.

## Colors

Defined once in `frontend/src/index.css` inside Tailwind's `@theme` block.
Tailwind turns `--color-accent` into `bg-accent`, `text-accent`, `border-accent`.

| Role                    | CSS Variable                 | Value                 |
| ----------------------- | ---------------------------- | --------------------- |
| Page background         | `--color-page`               | `#E9F0EB`             |
| Surface                 | `--color-surface`            | `#FFFFFF`             |
| Primary text            | `--color-ink`                | `#10241E`             |
| Muted text              | `--color-muted`              | `#4D635B`             |
| Lines and input borders | `--color-line`               | `#C9D6CE`             |
| Chalkboard, main action | `--color-accent`             | `#14493C`             |
| Chalkboard, hover       | `--color-accent-dark`        | `#0E352B`             |
| Text on the chalkboard  | `--color-chalk`              | `#F5F8F4`             |
| Block, and selected     | `--color-marigold`           | `#FFC233`             |
| Block                   | `--color-tomato`             | `#FF5A3C`             |
| Block                   | `--color-sky`                | `#8CC8FF`             |
| Block                   | `--color-pink`               | `#FFA6C9`             |
| Info, and tint          | `--color-info`, `-soft`      | `#1D5A91`, `#DFF0FF`  |
| Success, and tint       | `--color-success`, `-soft`   | `#1B7F4B`, `#D9F2E3`  |
| Warning, and tint       | `--color-warning`, `-soft`   | `#8A4B00`, `#FFECC2`  |
| Error, and tint         | `--color-error`, `-soft`     | `#B92E1B`, `#FFE3DC`  |

## Status Badges

The API sends the status. `Badge` turns it into a word, a colour and an icon.

| Status       | Meaning                                         | Colour  | Icon           |
| ------------ | ----------------------------------------------- | ------- | -------------- |
| Pending      | Not acknowledged, still before the due date     | Info    | Hourglass      |
| Overdue      | Not acknowledged, due date has passed           | Error   | CircleAlert    |
| Acknowledged | Acknowledged on time                            | Success | CircleCheck    |
| Late         | Acknowledged after the due date                 | Warning | Clock          |
| Completed    | Every member of the group is done               | Success | CircleCheckBig |

A badge always shows its word and icon. Colour is never the only signal.

`Tag` is the quiet label for facts that are not a status: Individual, Group, Leader,
"2 to do".

## Typography

One family: Gabarito (`@fontsource-variable/gabarito`), originally drawn for an online
learning platform.

- Landing headline: up to `6.75rem`, `font-extrabold`, tight spacing
- Page title: `text-4xl font-extrabold`
- Card title: `text-xl font-bold`
- Body: `text-base`. Secondary text: `text-sm text-muted`
- Sentence case everywhere.

## Shapes

- Cards and dialogs use `cut-corner`: square, with one corner cut off like the
  triangle block.
- Buttons, inputs and badges use `rounded-sm`. Progress bars are square.

## Components

No UI library. Basic components live in `components/ui/`:
Button, Input, Card, Badge, Tag, Modal, ProgressBar, ErrorMessage, ButtonGroup,
Breadcrumbs, LoadError (message with Try again and Back to home), SkeletonCards
(placeholder cards while a page loads), StatusBar (one bar split by status, with
the counts written below), StatusPop (a badge that celebrates when it turns to done),
PasswordInput (with a show/hide button) and Toaster.

- `Button` takes `loading`: a spinner, and disabled while the request runs.
- `Input` takes `hint` (shown under the field until there is an error) and `error`
  (red border, icon and text, linked with `aria-describedby`).
- Forms use `noValidate` and `useFieldErrors` from `hooks/`, with the rules in
  `utils/validation.js`: a field is checked when the person leaves it, again as they
  fix it, and every field on submit.
- Toasts: call `showToast("Changes saved")` from `utils/toast.js`. The `Toaster` in the
  layout shows it for a few seconds in a polite live region.

`components/blocks/BlockStage` draws the nine blocks. Give it a formation name from
`formations.js` and it moves them there.

## Motion

Built with GSAP.

- The blocks are the one big animation. Do not add fade-ins to ordinary sections.
- Inside the app, motion answers something the person did.
- Never make someone wait for an animation.
- Check `prefersLessMotion` from `utils/motion.js` and skip the movement when it is true.
- To animate only what was just added, use `useAnimateAdded` from `hooks/` and give
  each item a `data-key`.
- Group progress is one block per member. Blocks fill when a member acknowledges (or
  the leader does, for group work) and close up into one piece when the group is done.
- `ProgressBar` grows to its value with GSAP; its width is not an inline style.
- A wrong password shakes the login form once.
- After logging in, "Welcome back, <name>" shows for under a second.
- Acknowledging: the status badge pops and its check draws itself, the group's
  blocks join, and each member's badge ticks in turn. These play only when the status
  changes on the open page, never on a reload.

## Layout Patterns

- **Landing:** text on the left, blocks fixed on the right, rearranging per step. On
  phones the blocks stay at the top and the text scrolls below.
- **Login and register:** blocks on one side, form on the other.
- **Header:** chalkboard green, with the current page marked in marigold. On phones the
  links move to a second row and the user's name is hidden.
- **Page:** centred column, `max-w-5xl`, with a title and at most one main action.
- **Student courses (`/courses`):** a grid of course cards, one column on phones, two
  from `md:`, three from `lg:`. The whole card is a link.
- **Course page (`/courses/:id`):** breadcrumbs, course code, title and professor, a
  "My group" button, then assignment cards (one column, two from `md:`).
- **My group (`/courses/:id/group`):** the group in that course, with a Leader tag.
  Once the group has acknowledged anything, a lock note replaces the buttons.
- **Assignment page:** breadcrumbs, title and status, type and due date, the
  description, then the acknowledgment panel: a button for individual work and for the
  group leader, "Waiting for <leader>" for members, "Join or create a group" for
  students without one, and who acknowledged once it is done. The group card below
  shows progress blocks and each member's status.
- **Professor dashboard (`/professor`):** four stat tiles (courses, students,
  assignments, acknowledged %), then a grid of course cards with student and assignment
  counts, an acknowledged bar and a red "N overdue" badge.
- **Professor course (`/professor/courses/:id`):** tabs for Assignments (type, due date,
  a `StatusBar` split by status, View submissions and Edit), Students (group and how
  many acknowledged) and Groups (leader and members). One main action: New assignment.
- **Assignment form:** the course comes from the page; Individual or Group, locked with
  a note once anyone has acknowledged.
- **Tracking (`/professor/assignments/:id`):** Groups or Students view, and status
  chips with counts. The API applies the filter, and the list fades while it answers.
  Group work shows who acknowledged and when.
- **Analytics:** a course filter above the tiles and charts.
- **Loading and errors:** skeleton cards while loading; a card with Try again and Back
  to home when loading fails.
- **Forms:** one column, label above the input, error text below it.
- **Modals:** only for the acknowledgment confirmation.

## Interaction

- Buttons say what they do: "Create group", "Save changes", not "Submit".
- A button is disabled while its request is running.
- Empty states say what to do next.
- Every control is reachable by keyboard with a visible focus ring.

## Icons

Lucide React, only where an icon helps someone scan, and always beside text.
