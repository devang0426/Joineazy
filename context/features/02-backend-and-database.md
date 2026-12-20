# Feature 02 – Backend and Database

## Goal

An Express server connected to PostgreSQL, with all tables created.

**Needs:** a Neon connection string in `backend/.env`.

## Build

- Express app in `backend/` with CORS, JSON parsing and an error handler
- `.env.example`: `DATABASE_URL`, `JWT_SECRET`, `CLIENT_URL`, `PORT`
- `db/pool.js`: the connection pool
- `db/schema.sql`: the six tables from `architecture.md`, with their constraints
- `npm run db:setup`: creates the tables
- `npm run db:seed`: adds a professor and a few demo students, safe to run twice
- `GET /api/health`: confirms the database responds

## Not in this feature

Login, or any endpoint besides health.

## Done when

- [x] `/api/health` returns `{ "status": "ok" }` using the real database
- [x] Setup and seed work on an empty database
- [x] The database refuses a second group for the same student
- [x] An unknown URL returns a JSON `404`
