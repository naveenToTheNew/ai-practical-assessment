# Project Context (Cursor)

Persistent context for the AI assistant. Keep this accurate as the project evolves.

## What we're building

A Core **Support Ticket Management System** for internal users to create, update,
comment on, search, and progress support tickets through an enforced status lifecycle.

## Stack

- Frontend: React (Vite)
- Backend: Node.js + Express
- Database: SQLite (schema + seed versioned; db file git-ignored)
- Tests: integration tests for the status state machine (mandatory tier)

## Entities

- **User** (seeded only): id, name, email, role
- **Ticket**: id, title, description, priority, status, assignedTo, createdBy, createdAt, updatedAt
- **Comment**: id, ticketId, message, createdBy, createdAt

## Status state machine (backend-enforced — the signature piece)

```
Open        -> In Progress | Cancelled
In Progress -> Resolved | Cancelled
Resolved    -> Closed
```

Invalid transitions must be rejected by the backend (4xx) and handled clearly in the UI.

## Scope guardrails

- Build Core first; defer Stretch (auth, pagination, Swagger, Docker/CI, extra tiers).
- Do not expand app features at the expense of lifecycle artifacts.
- No secrets in the repo; only `.env.example` placeholders.

## Where things live

- App code: `src/`  | Tests: `tests/`  | DB: `database/`
- Lifecycle docs: root `*.md`  | Prompt history: `ai-prompts/`
