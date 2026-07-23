# AI Prompts — Implementation

For each entry: prompt (text/summary), AI response summary, what was accepted,
changed, rejected, and why.

## Phase 3 — Database + backend API

- **Prompt (summary):** Continue to Phase 3 — implement the SQLite schema, seed data,
  and the Express backend API per `api-contract.md` and `design-notes.md`, with the
  status state machine enforced on the backend.
- **Context provided:** The design docs (layered backend, error envelope, FSM table),
  the data model, and the API contract.
- **AI response summary:** Generated `database/schema.sql` (with enum `CHECK`/FK
  constraints + indexes), an idempotent `database/seed.js`, and the backend under
  `src/backend/` — config, `better-sqlite3` connection with schema bootstrap, a pure
  `domain/statusMachine.js`, services (ticket/comment/user), a validators module,
  controllers with a sync error-catching wrapper, routes, a central error handler, and
  the Express app/server split (app exported for tests).
- **Accepted:** Layered structure and the pure state-machine module as the single
  authority for transitions.
- **Changed / decided while implementing:**
  - Added a `setDb()` hook on the connection so Phase 5 tests can inject an isolated
    database without touching the real file.
  - Mapped SQLite constraint failures (`SQLITE_CONSTRAINT*`) to `400 VALIDATION_ERROR`
    in the error handler, so DB-level defenses surface cleanly instead of as 500s.
  - Kept controllers synchronous (better-sqlite3 is sync) but wrapped them in a
    `handle()` helper so thrown errors still reach the error middleware.
  - Made `seed.js` idempotent (clears tables + resets `sqlite_sequence`) so it can be
    re-run deterministically.
- **Rejected:** Async DB driver / ORM (kept sync `better-sqlite3` for simplicity).
- **Validation performed:** Smoke-tested every endpoint via curl —
  - valid transition `Open -> In Progress` → 200;
  - invalid `In Progress -> Closed` → **409 INVALID_TRANSITION** (with allowed list);
  - invalid enum status → 400; missing create fields → 400 with field details;
  - add comment → 201; empty comment → 400; unknown ticket → 404;
  - search (`q`) and status filter return the expected subsets.
