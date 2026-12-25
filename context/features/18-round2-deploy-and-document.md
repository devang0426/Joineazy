# Feature 18 – Round 2: Deploy and Document

## Goal

The new version is live, the README explains it with pictures, and Devang has
everything for the submission PDF.

## Deploy

- Reset and reseed Neon with feature 12's data
- Redeploy both Vercel projects; check both demo logins on the live site

## README

- Updated overview: courses, groups with leaders, individual and group assignments
- **UI/UX design choices and why**: course-first navigation, status badges with
  icons, leader-only acknowledgment, motion that answers actions, mobile grid
- Setup for frontend and backend locally (with the new seed)
- Screenshots in `docs/screenshots/`: landing, login with errors, student dashboard,
  course page, group assignment as leader and as member, professor dashboard,
  tracking with a filter, phone view. One GIF of a leader acknowledging.
- Component structure diagram (pages → components → `api/` → routes → controllers →
  queries → tables)
- Updated database schema (with a diagram), API endpoints and design decisions

## For Devang

- Demo video: UI flow, how frontend and backend talk, database structure, full
  walkthrough
- `FullName-Round2.pdf` with the GitHub link, video link and live link
- Submit through the Google Form before Saturday 26 Dec, 11:30 AM

## Done when

- [ ] The live site runs the full student and professor flow at phone and desktop size
- [ ] Every screenshot in the README loads on GitHub
- [ ] Setup steps work from a fresh clone
- [ ] `progress-tracker.md` is up to date
