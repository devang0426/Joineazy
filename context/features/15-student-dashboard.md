# Feature 15 – Student Dashboard, Course Page and Assignment Page

## Goal

A student starts from their courses, opens one, and sees exactly what they need to
do for each assignment.

## Frontend

- `/courses` (student home): a grid of course cards (1 column on phones, 2 on
  tablets, 3 on desktop). Each card: code, title, professor, a progress bar of
  acknowledged assignments and a badge with the count. The whole card is a link.
- `/courses/:id`: course header, then a list of assignment cards with title, type
  badge (Individual / Group), due date and status badge
- `/courses/:id/group`: the My group page, moved under the course. A "Leader" badge
  next to the leader.
- `/assignments/:id`: title, description, due date, type, "Open OneDrive" link, then
  the acknowledgment panel:
  - Individual: two-step acknowledge, as before
  - Group, leader: two-step acknowledge, the modal says "This acknowledges for all
    N members"
  - Group, member: no button; "Waiting for <leader> to acknowledge" or
    "Acknowledged by <leader> on <date>"
  - Group, no group: a prompt linking to the course's group page
  - Group: members list and progress, each member marked once the group is done
- Navbar: "Courses" replaces "Assignments" and "My group"; breadcrumbs on course and
  assignment pages

## Rules

- Status badges use the four statuses from feature 13, each with its own colour and
  icon, not only colour.
- Loading shows skeleton cards, not a blank page. Errors show the message with a
  retry button.
- An empty course list says "You are not enrolled in any courses yet".

## Done when

- [x] Asha (leader) acknowledges a group assignment; Rohan (member) sees it after a
  refresh
- [x] Rohan sees no acknowledge button on that assignment
- [x] The course grid is 1/2/3 columns at phone, tablet and desktop width
- [x] Old URLs (`/assignments`, `/group`) redirect to `/courses`
- [x] `ui-context.md` describes the new pages
