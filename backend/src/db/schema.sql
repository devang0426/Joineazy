-- Running this file resets the database: everything is dropped and created again.
DROP VIEW IF EXISTS expected_submissions;
DROP TABLE IF EXISTS submissions, assignment_groups, assignments, group_members, groups,
  enrollments, courses, users CASCADE;

CREATE TABLE users (
  id            INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,
  student_id    TEXT UNIQUE,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL CHECK (role IN ('student', 'professor')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (role = 'professor' OR student_id IS NOT NULL)
);

CREATE TABLE courses (
  id           INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code         TEXT NOT NULL UNIQUE,
  title        TEXT NOT NULL,
  professor_id INTEGER NOT NULL REFERENCES users (id),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE enrollments (
  course_id   INTEGER REFERENCES courses (id),
  student_id  INTEGER REFERENCES users (id),
  enrolled_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (course_id, student_id)
);

-- The leader must be enrolled in the course. UNIQUE (id, course_id) lets
-- group_members point at a group and its course together.
CREATE TABLE groups (
  id         INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  course_id  INTEGER NOT NULL,
  name       TEXT NOT NULL,
  leader_id  INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (id, course_id),
  FOREIGN KEY (course_id, leader_id) REFERENCES enrollments (course_id, student_id)
);

-- The primary key allows one group per student in each course. The two foreign
-- keys make sure the group is in that course and the student is enrolled in it.
CREATE TABLE group_members (
  course_id INTEGER NOT NULL,
  user_id   INTEGER NOT NULL,
  group_id  INTEGER NOT NULL,
  joined_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (course_id, user_id),
  FOREIGN KEY (group_id, course_id) REFERENCES groups (id, course_id),
  FOREIGN KEY (course_id, user_id) REFERENCES enrollments (course_id, student_id)
);

-- Every student enrolled in the course gets the assignment.
CREATE TABLE assignments (
  id            INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  course_id     INTEGER NOT NULL REFERENCES courses (id),
  title         TEXT NOT NULL,
  description   TEXT NOT NULL,
  due_date      TIMESTAMPTZ NOT NULL,
  onedrive_link TEXT NOT NULL,
  type          TEXT NOT NULL CHECK (type IN ('individual', 'group')),
  created_by    INTEGER NOT NULL REFERENCES users (id),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- One row per acknowledgment: by a student for individual work (user_id), or by
-- the leader for the whole group (group_id). Exactly one of the two is set.
CREATE TABLE submissions (
  id              INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  assignment_id   INTEGER NOT NULL REFERENCES assignments (id),
  user_id         INTEGER REFERENCES users (id),
  group_id        INTEGER REFERENCES groups (id),
  acknowledged_by INTEGER NOT NULL REFERENCES users (id),
  acknowledged_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (num_nonnulls(user_id, group_id) = 1),
  UNIQUE (assignment_id, user_id),
  UNIQUE (assignment_id, group_id)
);

-- One row for every enrolled student and every assignment in their course. A group
-- assignment takes its acknowledgment from the student's group, so one row by the
-- leader counts for every member. This is the only place that decides who gets what
-- and what their status is.
CREATE VIEW expected_submissions AS
SELECT
  a.id AS assignment_id,
  a.course_id,
  a.type,
  a.due_date,
  e.student_id AS user_id,
  gm.group_id,
  s.acknowledged_by,
  s.acknowledged_at,
  CASE
    WHEN s.acknowledged_at > a.due_date THEN 'late'
    WHEN s.acknowledged_at IS NOT NULL THEN 'acknowledged'
    WHEN now() > a.due_date THEN 'overdue'
    ELSE 'pending'
  END AS status
FROM assignments a
JOIN enrollments e ON e.course_id = a.course_id
LEFT JOIN group_members gm ON gm.course_id = a.course_id AND gm.user_id = e.student_id
LEFT JOIN submissions s ON s.assignment_id = a.id AND (
  (a.type = 'individual' AND s.user_id = e.student_id) OR
  (a.type = 'group' AND s.group_id = gm.group_id)
);
