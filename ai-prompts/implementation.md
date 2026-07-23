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

## Phase 4 — Frontend Core UI (React + Vite)

- **Prompt (summary):** Continue to Phase 4 — build the React frontend per `ui-flow.md`:
  ticket list with search/filter, create form, and a detail view with status actions
  and comments, all wired to the Phase 3 API with clear error states.
- **Context provided:** `ui-flow.md`, `api-contract.md`, and the working backend
  (error envelope with `VALIDATION_ERROR`/`INVALID_TRANSITION`/`NOT_FOUND`).
- **AI response summary:** Scaffolded a Vite React app with `react-router-dom`; an
  `api/client.js` fetch wrapper that throws a typed `ApiError` carrying the backend
  envelope; three pages (TicketList, CreateTicket, TicketDetail); shared badge/error
  components; and a stylesheet.
- **Accepted:** Router-based three-page structure; a single API client that surfaces
  field-level and transition errors.
- **Changed / decided while implementing:**
  - Used a Vite dev **proxy** (`/api` → `:4000`) so the frontend uses relative URLs and
    avoids CORS friction in development.
  - The detail page renders **only the allowed transition buttons** (mirroring the FSM
    via `constants.js`) for good UX, but still surfaces a `409` banner if the backend
    rejects — the backend stays the source of truth.
  - Mapped `VALIDATION_ERROR.details` to **inline field errors**; other errors (incl.
    `409 INVALID_TRANSITION`, network) show as a dismissible banner.
  - Debounced the keyword search (250ms) to avoid a request per keystroke.
  - Simulated the "current user" as a fixed seeded id (no auth in Core).
- **Rejected:** A global state library — local component state is sufficient for Core.
- **Validation performed:** `vite build` succeeds (40 modules); started backend + Vite
  together and confirmed the dev proxy serves the app and returns seeded
  tickets/users through `/api`. No linter errors.
- **Note:** `npm audit` reports 2 advisories in frontend **dev** dependencies
  (vite/esbuild chain); not fixing via `--force` to avoid breaking changes, and they do
  not ship in the built app.
