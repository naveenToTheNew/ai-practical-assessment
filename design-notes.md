# Design Notes

Design decisions for the Core Support Ticket Management System. Traceable back to
`requirements-analysis.md` and `acceptance-criteria.md`.

## Architecture Overview (frontend, backend, database)

A classic three-tier layout:

```
+-------------------+        HTTP/JSON        +----------------------+       SQL       +-----------+
|   React (Vite)    | <---------------------> |  Node.js + Express   | <-------------> |  SQLite   |
|  SPA frontend     |   REST /api/*           |  REST API + logic    |   better-      |  file DB  |
|  (browser)        |                         |  (validation, FSM)   |   sqlite3       |           |
+-------------------+                         +----------------------+                 +-----------+
```

- **Frontend**: React single-page app (Vite dev server) calling a REST API. Talks JSON
  only; contains no authoritative business rules (it mirrors them for UX but the
  backend is the source of truth).
- **Backend**: Express app exposing `/api/*`. Layered as
  **routes → controllers → services → data access**. The status **state machine** lives
  in a small pure module in the service layer so it is unit/integration testable.
- **Database**: SQLite via `better-sqlite3` (synchronous, simple, zero external
  service). Schema created by a versioned SQL script; seed data by a seed script.

### Why this shape

- Smallest reproducible full-stack setup that satisfies persistence + REST + tests.
- Clear separation keeps the state-machine logic isolated and testable — the piece the
  assessment weighs most.
- SQLite file persists across restarts (NFR1/EC10) with no service to run.

## Project Structure (planned)

```
src/
  backend/
    package.json
    src/
      app.js            # express app (exported for tests)
      server.js         # start listener
      db/
        connection.js   # opens SQLite, applies schema
      domain/
        statusMachine.js # pure transition rules (the signature piece)
      services/
        ticketService.js
        commentService.js
        userService.js
      controllers/
        ticketController.js
        commentController.js
        userController.js
      routes/
        index.js
      middleware/
        validate.js      # request validation
        errorHandler.js  # consistent error responses
  frontend/
    package.json
    src/
      api/client.js
      pages/ (TicketList, TicketDetail, CreateTicket)
      components/
      App.jsx, main.jsx
database/
  schema.sql
  seed.sql (or seed.js)
tests/
  stateMachine.integration.test.js
```

## Frontend Design

- **Pages**: Ticket List, Create Ticket, Ticket Detail (see `ui-flow.md`).
- **State**: local component state + a thin `api/client.js` wrapper around `fetch`;
  no global store needed for Core.
- **Status actions**: the detail page requests allowed next states (mirrors the FSM)
  and only renders valid transition buttons — but the backend still enforces.
- **Error UX**: every API call handles non-2xx by reading the error body and showing an
  inline message (validation errors near fields, transition/40x errors as a banner).

## Backend Design

- **Framework**: Express with JSON body parsing.
- **Layering**: routes delegate to controllers; controllers call services; services use
  the data-access layer and the state-machine module.
- **State machine**: `domain/statusMachine.js` exposes
  `canTransition(from, to)` and `assertTransition(from, to)` and a
  `getAllowedTransitions(from)` helper. It is the single authority for status changes.
- **IDs / timestamps**: server-generated; `updatedAt` refreshed on every update.
- **Config**: `DB_PATH`/`PORT` via env with `.env.example`; sensible defaults for local.

## Database Design

See `data-model.md` for full schema. Three tables — `users`, `tickets`, `comments` —
with foreign keys from `tickets` to `users` (creator/assignee) and from `comments` to
`tickets`/`users`. `status` and `priority` constrained via `CHECK` constraints so the
DB rejects invalid enums even if application validation is bypassed (defense in depth).

## Validation Strategy

- **Where**: at the API boundary (middleware/service), before any DB write — the
  backend is the source of truth (NFR3).
- **What**:
  - Required fields on create (`title`, `description`, `priority`, `createdBy`).
  - Enum checks: `priority ∈ {Low, Medium, High}`, `status ∈` the five states.
  - Referential checks: `assignedTo`/`createdBy` must be existing users.
  - Comment `message` non-empty (trimmed).
  - Length bounds: `title` ≤ 200, `description`/`message` ≤ 5000.
  - Status changes go **only** through `statusMachine.assertTransition`.
- **Defense in depth**: DB `CHECK`/`FOREIGN KEY` constraints back up app validation.

## Error Handling Strategy

Consistent JSON error shape from a central error handler:

```json
{ "error": { "code": "VALIDATION_ERROR", "message": "…", "details": [ ... ] } }
```

- `400 VALIDATION_ERROR` — bad/missing fields, invalid enum.
- `409 INVALID_TRANSITION` — status change not allowed by the state machine.
- `404 NOT_FOUND` — ticket/user/comment does not exist.
- `500 INTERNAL_ERROR` — unexpected; message not leaked in detail.

Controllers throw typed errors; the error-handling middleware maps them to responses so
handlers stay clean and responses stay uniform.

## Testing Strategy Link

See `test-strategy.md`. The mandatory tier is **integration tests for the status state
machine** exercised through the API (valid transitions succeed, invalid rejected).
