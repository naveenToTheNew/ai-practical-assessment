# Support Ticket Management System

AI-assisted full-stack mini project for the JS AI Capability Exercise.

A small internal application for managing support tickets: create, update, comment on,
search, and progress tickets through an enforced status lifecycle.

## Status

Work in progress — being built phase by phase. See `implementation-plan.md`.

## Tech Stack (planned)

- **Frontend:** React (Vite)
- **Backend:** Node.js + Express
- **Database:** SQLite (file-based, local; schema + seed scripts versioned)
- **Tests:** Integration tests for the ticket status state machine (mandatory tier)

> Stack chosen as a sensible default for a JS assessment with the simplest local
> database setup. Auth is out of scope for Core (optional Stretch).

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

> Detailed setup, migration, seed, and run instructions will be completed in
> Phase 6. Placeholder for now.

```bash
# Backend
cd src/backend && npm install && npm run dev

# Frontend
cd src/frontend && npm install && npm run dev
```

## Lifecycle Artifacts

This repo is graded as much on *how* AI was used across the lifecycle as on the app.
Key documents:

- `requirements-analysis.md`, `acceptance-criteria.md`, `implementation-plan.md`
- `design-notes.md`, `api-contract.md`, `data-model.md`, `ui-flow.md`
- `test-strategy.md`, `test-results.md`, `debugging-notes.md`
- `code-review-notes.md`, `review-fixes.md`
- `reflection.md`, `pr-description.md`, `final-ai-usage-summary.md`
- `tool-workflow.md` and `ai-prompts/`
