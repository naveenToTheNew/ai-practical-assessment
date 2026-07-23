# PR Description

## Summary

Implements the Core Support Ticket Management System: a React frontend, an Express REST
API, and a SQLite database, with a backend-enforced ticket status state machine and the
full set of lifecycle artifacts.

## Features Implemented

- Create, list, view, and update tickets (title, description, priority, assignee).
- Change ticket status through an enforced state machine (invalid transitions rejected).
- Add and view comments on a ticket.
- Keyword search (title/description) and filter by status (combinable).
- Backend validation of required fields and enums; meaningful UI error states.
- Data persists across restarts (SQLite file).

## Technical Changes

- **Backend** (`src/backend/`): layered Express app (routes → controllers → services →
  data access) with a pure `domain/statusMachine.js` as the single transition authority,
  request validators, and a central error handler with a consistent error envelope
  (`VALIDATION_ERROR` 400, `INVALID_TRANSITION` 409, `NOT_FOUND` 404).
- **Frontend** (`src/frontend/`): Vite + React Router app with a typed API client, three
  pages (list, create, detail), and inline/banners for errors. Dev server proxies `/api`.

## Database Changes

- `database/schema.sql` — `users`, `tickets`, `comments` with enum `CHECK` and
  `FOREIGN KEY` constraints and indexes.
- `database/seed.js` — idempotent seed (4 users, 6 tickets, 3 comments).
- SQLite file and `node_modules` are git-ignored; only `.env.example` is committed.

## Testing Done

- Jest + supertest, run against an isolated in-memory SQLite database.
- **31 tests passing**: state-machine integration (valid succeed / invalid rejected /
  status validation), create-validation and search/filter, and pure state-machine units.
- Command: `cd src/backend && npm test`. See `test-results.md`.

## AI Usage Summary

Built with Cursor in a spec-driven workflow (persistent context + rules in
`tool-specific/cursor-workflow/`), phase by phase with a commit per milestone. Prompt
history grouped by activity in `ai-prompts/`. A real debugging episode
(`mime@1` vs `mime@2` in the test setup) is documented in `debugging-notes.md`.

## Screenshots / Demo Notes

Run the backend (`npm run migrate && npm run seed && npm run dev`) and the frontend
(`npm run dev`), then open http://localhost:5173. The list supports search/filter; the
detail page shows only valid status actions and rejects invalid transitions with a
clear message.

## Known Limitations

- No authentication (out of Core scope); the "current user" is a fixed seeded id.
- No pagination/sorting; keyword search is a simple `LIKE` match.
- Frontend has no component tests yet.

## Future Improvements

Authentication + protected routes, pagination/sorting, OpenAPI docs, CI workflow, Docker
setup, and frontend component tests (all Stretch).
