# Support Ticket Management System

AI-assisted full-stack mini project for the JS AI Capability Exercise.

A small internal application for managing support tickets: create, update, comment on,
search, and progress tickets through an enforced status lifecycle.

## Status

Core in progress — backend API and React frontend are working end to end.
Being built phase by phase; see `implementation-plan.md`.

## Tech Stack

- **Frontend:** React (Vite) + React Router
- **Backend:** Node.js + Express, `better-sqlite3`
- **Database:** SQLite (file-based, local; schema + seed scripts versioned)
- **Tests:** Jest + supertest — integration tests for the ticket status state machine
  (mandatory tier), plus unit and validation/search tests

> Stack chosen as a sensible default for a JS assessment with the simplest local
> database setup. Auth is out of scope for Core (optional Stretch).

## Status Lifecycle (backend-enforced)

```
Open        -> In Progress | Cancelled
In Progress -> Resolved | Cancelled
Resolved    -> Closed
```

Invalid transitions are rejected by the API (`409 INVALID_TRANSITION`) and handled in
the UI. `Closed` and `Cancelled` are terminal.

## Repository Layout

| Path | Purpose |
|------|---------|
| `src/` | Application source (frontend + backend) |
| `tests/` | Automated tests |
| `database/` | Schema/migrations, seed data, setup notes |
| `ai-prompts/` | Prompt history grouped by lifecycle activity |
| `tool-specific/cursor-workflow/` | Cursor persistent context, spec, rules |
| `*.md` (root) | Lifecycle artifacts (requirements, design, testing, review, reflection) |

## Setup

Prerequisites: Node.js 18+ and npm.

### 1. Backend (API + database)

```bash
cd src/backend
npm install
cp .env.example .env      # optional; sensible defaults are used otherwise
npm run migrate           # create the SQLite file + schema (idempotent)
npm run seed              # load sample users, tickets, comments
npm run dev               # API on http://localhost:4000
```

Quick check: `curl http://localhost:4000/api/health` → `{"status":"ok"}`.

### 2. Frontend (React app)

```bash
cd src/frontend
npm install
npm run dev               # app on http://localhost:5173 (proxies /api to :4000)
```

Open http://localhost:5173. The Vite dev server proxies `/api` to the backend, so
run the backend first.

### 3. Tests

```bash
cd src/backend
npm test                  # runs the Jest suite (root tests/ folder)
```

Tests run against an isolated in-memory SQLite database, so they don't touch dev data.
Current status: **31 passing** (see `test-results.md`).

## API Endpoints

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/users` | List seeded users |
| GET | `/api/tickets` | List; `?q=` keyword search, `?status=` filter |
| POST | `/api/tickets` | Create a ticket |
| GET | `/api/tickets/:id` | Ticket detail |
| PATCH | `/api/tickets/:id` | Update fields / reassign |
| POST | `/api/tickets/:id/status` | Change status (state machine) |
| GET | `/api/tickets/:id/comments` | List comments |
| POST | `/api/tickets/:id/comments` | Add a comment |

See `api-contract.md` for request/response shapes and validation rules.

## Lifecycle Artifacts

This repo is graded as much on *how* AI was used across the lifecycle as on the app.
Key documents:

- `requirements-analysis.md`, `acceptance-criteria.md`, `implementation-plan.md`
- `design-notes.md`, `api-contract.md`, `data-model.md`, `ui-flow.md`
- `test-strategy.md`, `test-results.md`, `debugging-notes.md`
- `code-review-notes.md`, `review-fixes.md`
- `reflection.md`, `pr-description.md`, `final-ai-usage-summary.md`
- `tool-workflow.md` and `ai-prompts/`
