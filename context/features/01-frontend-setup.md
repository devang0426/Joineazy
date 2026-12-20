# Feature 01 – Frontend Setup

## Goal

A running React app with our Tailwind design tokens and basic UI components.

## Build

- Git repository at the project root, with a `.gitignore`
- React + Vite in `frontend/`, with React Router
- Tailwind CSS v4 through its Vite plugin
- Colours and font from `ui-context.md` in `src/index.css`
- `components/ui/`: Button, Input, Card, Badge, Modal, ProgressBar
- A temporary page showing every component (removed in feature 03)

## Not in this feature

Real pages, API calls.

## Done when

- [x] `npm run dev` shows the page with the right colours and font
- [x] The modal closes with Escape and returns focus
- [x] The page looks right at phone width
- [x] `npm run build` passes
