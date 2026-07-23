# Database Setup Notes

- **Database:** SQLite (file-based, local).
- **Choice rationale:** zero external service to run, simplest reproducible local
  setup, satisfies the mandatory persistence requirement.

## Planned artifacts (Phase 3)

- `schema.sql` (or migration files) — table definitions for User, Ticket, Comment.
- `seed.sql` (or a seed script) — sample users (with roles), tickets, and comments.
- `.env.example` — environment variable placeholders (e.g. `DATABASE_URL`/`DB_PATH`).

## Run locally (to be finalized in Phase 6)

1. Install backend dependencies.
2. Run the migration/initialization script to create the schema.
3. Run the seed script to load sample data.
4. Start the backend; the SQLite file persists data across restarts.

> The database file itself is git-ignored; schema and seed scripts are versioned.
