CREATE TABLE IF NOT EXISTS users (
  id            INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,
  student_id    TEXT UNIQUE,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL CHECK (role IN ('student', 'admin')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (role = 'admin' OR student_id IS NOT NULL)
);

CREATE TABLE IF NOT EXISTS groups (
  id         INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name       TEXT NOT NULL,
  created_by INTEGER NOT NULL REFERENCES users (id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- user_id alone is the primary key, so a student can only be in one group.
CREATE TABLE IF NOT EXISTS group_members (
  user_id   INTEGER PRIMARY KEY REFERENCES users (id),
  group_id  INTEGER NOT NULL REFERENCES groups (id),
  joined_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS assignments (
  id            INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title         TEXT NOT NULL,
  description   TEXT NOT NULL,
  due_date      TIMESTAMPTZ NOT NULL,
  onedrive_link TEXT NOT NULL,
  assigned_to   TEXT NOT NULL CHECK (assigned_to IN ('all', 'groups')),
  created_by    INTEGER NOT NULL REFERENCES users (id),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Only used when assignments.assigned_to is 'groups'.
CREATE TABLE IF NOT EXISTS assignment_groups (
  assignment_id INTEGER REFERENCES assignments (id),
  group_id      INTEGER REFERENCES groups (id),
  PRIMARY KEY (assignment_id, group_id)
);

-- One row means: this student confirmed this assignment.
CREATE TABLE IF NOT EXISTS submissions (
  assignment_id INTEGER REFERENCES assignments (id),
  user_id       INTEGER REFERENCES users (id),
  confirmed_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (assignment_id, user_id)
);

-- One row for every student who should submit each assignment. confirmed_at is
-- empty until they confirm. This is the only place that decides who gets what.
CREATE OR REPLACE VIEW expected_submissions AS
SELECT a.id AS assignment_id, u.id AS user_id, gm.group_id, s.confirmed_at
FROM assignments a
JOIN users u ON u.role = 'student'
LEFT JOIN group_members gm ON gm.user_id = u.id
LEFT JOIN submissions s ON s.assignment_id = a.id AND s.user_id = u.id
WHERE a.assigned_to = 'all'
   OR EXISTS (
     SELECT 1 FROM assignment_groups ag
     WHERE ag.assignment_id = a.id AND ag.group_id = gm.group_id
   );
