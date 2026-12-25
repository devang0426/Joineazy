# Joineazy – Student, Group & Assignment Management

## Overview

A role-based web app for coursework done in groups. Professors post
assignments with a OneDrive submission link. Students form groups, upload their
work to OneDrive, and confirm in the app that they have submitted. Professors
see who has confirmed, by group and by student, without chasing anyone.

The app never stores the submitted files. It only records the confirmation.

Built for the Joineazy Full Stack Intern assignment (Task 1).
**Deadline: Tuesday, 22 December 2026, 10:00 PM.**

## Goals

1. Cover every student and professor requirement in the brief.
2. Keep the code small enough to explain line by line in the interview.
3. Ship a deployed link, a demo video and a complete README on time.

## Roles

| Role    | In the UI | How the account is created                      |
| ------- | --------- | ----------------------------------------------- |
| student | Student   | Registers in the app                            |
| professor | Professor | Created by the seed script, never by signing up |

## Core User Flow

1. Professor logs in and creates an assignment for everyone or for chosen groups.
2. Student registers, logs in and creates a group.
3. Student adds members by email or student ID.
4. Student opens an assignment and follows its OneDrive link to upload the work.
5. Student clicks "Yes, I have submitted", then confirms a second time.
6. The group's progress bar moves. At 100% the group gets a "Completed" badge.
7. Professor sees the confirmation in tracking and analytics.

## Features

### Everyone

- Animated landing page
- One-click login with a demo student or demo professor account

### Student

- Register and log in
- Create a group, add and remove members, leave a group
- View assignments and open their OneDrive links
- Confirm submission in two steps
- See group progress for each assignment

### Professor

- Create, edit and view assignments
- Assign to all students or to specific groups
- Track confirmations by group and by student
- View completion analytics

## Product Rules

The brief leaves these open. This is how the app behaves:

1. A student belongs to **one group at a time**.
2. Adding a member is **immediate**, with no accept step. The person must already
   be registered, and they can leave the group themselves.
3. Only the **group's creator** adds or removes members. The creator cannot leave.
4. **Each student confirms for themselves.** Group progress is the number of
   members who confirmed divided by the number of members.
5. A student without a group still sees, and can confirm, assignments given to
   all students.
6. Confirming **after the due date is allowed** and is shown as "Late".
7. A confirmation **cannot be undone**.
8. All professors share one workspace: any professor can edit any assignment.

## Scope

### In Scope

- Everything under Features
- Responsive layout for phone and desktop
- Deployment, README with ER diagram, demo video

### Out of Scope

- File uploads or any OneDrive API integration
- Email invitations, notifications and password reset
- Courses, grading, comments and chat
- Deleting assignments or groups

## Success Criteria

1. A new student can register, create a group and add a member by email or ID.
2. A student only sees assignments meant for them.
3. Confirming takes two deliberate clicks and updates group progress.
4. A professor can create and edit an assignment and choose who receives it.
5. A professor can tell which groups and which students have not confirmed.
6. A student calling a professor endpoint gets a `403`.
7. The deployed link works on a phone and on a laptop.
