# Feature 03 – Authentication

## Goal

Students can register, everyone can log in, and each role sees only its own area.

## Backend

- `POST /auth/register`: name, email, student ID, password (8 characters or more)
- `POST /auth/login`, `GET /auth/me`
- `requireAuth`, `requireRole` and `validate` middleware
- Emails are stored in lowercase

## Frontend

- `api/client.js`: adds the token and turns error responses into messages
- `AuthContext`: user, login, register, logout
- Register and login pages
- `Layout` with the navbar, and `ProtectedRoute` with a role check
- After login, students land on `/assignments` and professors on `/admin/assignments`

## Rules

- A `role` sent to register is ignored.
- A wrong email and a wrong password give the same message.

## Done when

- [ ] A new student can register and stays logged in after a refresh
- [ ] The seeded professor can log in
- [ ] A duplicate email or student ID shows a clear error
- [ ] A student opening an `/admin` page is redirected
- [ ] A missing or invalid token gets a `401`
- [ ] An expired session returns the user to login
