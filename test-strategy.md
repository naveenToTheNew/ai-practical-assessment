# Test Strategy

## Test Scope

**Mandatory Core tier: integration tests for the status state machine**, exercised
through the Express API against a real (temporary) SQLite database. This is the
signature judgment piece: valid transitions succeed, invalid transitions are rejected.

- **Runner**: a JS test runner (Jest or Node's built-in `node:test`) + `supertest` to
  drive the Express app in-process (the app is exported from `app.js` for this).
- **DB isolation**: each test run uses a fresh temporary SQLite file (or `:memory:`),
  schema applied and minimal fixtures seeded, torn down afterward — so tests are
  deterministic and independent.

## Unit Tests

- `domain/statusMachine.js` pure functions: `canTransition(from, to)` and
  `getAllowedTransitions(from)` for every state (Core-friendly; also aids the
  integration tests). Full unit matrix is otherwise Stretch.

## Component Tests

- Frontend component tests are **Stretch** (not in Core scope).

## API / Integration Tests (primary)

Through the API:

1. **Valid transitions** (each returns 200 and persists the new status):
   - `Open -> In Progress`
   - `Open -> Cancelled`
   - `In Progress -> Resolved`
   - `In Progress -> Cancelled`
   - `Resolved -> Closed`
2. **Invalid transitions** (each returns `409 INVALID_TRANSITION`, status unchanged):
   - `Open -> Resolved`, `Open -> Closed`
   - `In Progress -> Closed`
   - `Resolved -> In Progress`
   - any transition out of `Closed` or `Cancelled` (terminal)
   - same-state no-op (e.g. `Open -> Open`)
3. **Validation around status**:
   - missing `status` → `400`
   - invalid enum (`status: "Frozen"`) → `400`
   - status change on a non-existent ticket → `404`

Supporting (lightweight) coverage where cheap: create validation (missing required
fields → 400), search/filter returns expected subsets.

## Edge Case Tests

- Transition out of a terminal state is rejected.
- No-op / same-state transition is rejected (per state-machine table).
- Invalid enum and missing body handled before touching the DB.

## Tests Not Covered (and why)

- Frontend unit/component tests — Stretch; Core focuses on backend correctness.
- Auth/permission tests — auth is out of scope for Core.
- Load/performance — single-user local scope (NFR6/A6).
