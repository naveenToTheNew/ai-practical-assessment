-- Support Ticket Management System — schema (SQLite)
-- Enums enforced via CHECK constraints; relationships via FOREIGN KEYs.

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id    INTEGER PRIMARY KEY AUTOINCREMENT,
  name  TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role  TEXT NOT NULL CHECK (role IN ('Admin', 'Agent'))
);

CREATE TABLE IF NOT EXISTS tickets (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  title       TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 200),
  description TEXT NOT NULL CHECK (length(description) BETWEEN 1 AND 5000),
  priority    TEXT NOT NULL CHECK (priority IN ('Low', 'Medium', 'High')),
  status      TEXT NOT NULL DEFAULT 'Open'
                CHECK (status IN ('Open', 'In Progress', 'Resolved', 'Closed', 'Cancelled')),
  assignedTo  INTEGER REFERENCES users(id),
  createdBy   INTEGER NOT NULL REFERENCES users(id),
  createdAt   TEXT NOT NULL,
  updatedAt   TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS comments (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  ticketId  INTEGER NOT NULL REFERENCES tickets(id),
  message   TEXT NOT NULL CHECK (length(message) BETWEEN 1 AND 5000),
  createdBy INTEGER NOT NULL REFERENCES users(id),
  createdAt TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_tickets_status ON tickets(status);
CREATE INDEX IF NOT EXISTS idx_comments_ticketId ON comments(ticketId);
