# Feature 19 – Professors Can Make Groups

## Goal

Groups do not only come from students. A professor can put students who have no
group yet into a new group in their course and choose its leader.

## API

- `POST /courses/:id/groups` as a professor: `{ name, leaderId, memberIds }`
- Course must be theirs (`404`). Every student must be enrolled (`400`) and not in a
  group yet (`409`, naming the student and their group)
- The group and all its members are saved in one transaction
- The student route on the same URL is unchanged

## Frontend

- Course page, Groups tab: a "New group" button opens a form with the group name,
  a checklist of students without a group, and a leader choice among those picked
- Toast on success; the Groups and Students tabs both update
- When everyone already has a group, the form says so

## Done when

- [x] A professor makes a group of two with a chosen leader, and the leader sees the
  leader controls and the acknowledge button
- [x] Wrong course, a non-enrolled student, an already grouped student and bad input
  are refused, and no half-made group is left
- [x] Students still start their own groups the same way
- [x] No console errors or sideways scrolling at phone width
