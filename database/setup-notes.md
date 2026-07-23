# Database Setup Notes

- **Database:** SQLite (file-based, local) via `better-sqlite3`.
- **Choice rationale:** zero external service to run, simplest reproducible local
  setup, satisfies the mandatory persistence requirement.

## Artifacts

- `schema.sql` — table definitions for `users`, `tickets`, `comments`, with enum
  `CHECK` constraints, foreign keys, and indexes.
- `seed.js` — idempotent seed script (clears then inserts sample users, tickets,
  comments).
- Backend `.env.example` — `PORT`, `DB_PATH`, `CORS_ORIGIN` placeholders.

## Run locally

From `src/backend/` (after `npm install`):

```bash
cp .env.example .env          # optional; sensible defaults are used otherwise
npm run migrate               # creates the SQLite file + schema (idempotent)
npm run seed                  # loads sample data
npm run dev                   # starts the API on http://localhost:4000
```

- The database file defaults to `src/backend/data/support.sqlite` (git-ignored).
- Schema uses `CREATE TABLE IF NOT EXISTS`, so `migrate` is safe to re-run.
- Data persists across restarts (the file is reused); re-running `seed` resets it.

## Verify

```bash
curl localhost:4000/api/health          # {"status":"ok"}
curl localhost:4000/api/tickets         # seeded tickets
curl "localhost:4000/api/tickets?status=Open&q=login"
```
