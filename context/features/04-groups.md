# Feature 04 – Groups

## Goal

A student can create a group and manage its members.

## Backend

- `POST /groups`: creates the group and adds its creator, in one transaction
- `GET /groups/me`: the group with its members, or `null`
- `POST /groups/me/members`: one field that accepts an email or a student ID
- `DELETE /groups/me/members/:userId`: remove a member, or leave
- `GET /groups`: all groups with member counts, for professors

## Frontend

- "My group" page
  - No group: a short explanation and a create form
  - In a group: the member list, with the creator marked
  - Creator: an add form and remove buttons
  - Other members: a "Leave group" button

## Rules

- One group per student.
- Only the creator adds or removes members. The creator cannot leave.
- The person added must be a registered student.

## Done when

- [ ] Adding works by email and by student ID
- [ ] Clear errors for: no such student, already in a group
- [ ] A non-creator trying to add someone gets a `403`
- [ ] A removed student can join another group
