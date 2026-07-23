# Review Fixes

Concrete fixes applied after the Phase 6 review (see `code-review-notes.md`).
All changes are in the Phase 6 commit.

## 1. Malformed JSON body now returns 400 (was 500)

- **File:** `src/backend/src/middleware/errorHandler.js`
- **Change:** Detect the body-parser error (`err.type === 'entity.parse.failed'`) and
  respond `400 VALIDATION_ERROR` with a clear message, before the generic 500 fallback.
- **Why:** A malformed request body is a client error, not a server error; returning 500
  was misleading and inconsistent with the rest of the error contract.
- **Test:** Added `malformed JSON body -> 400 VALIDATION_ERROR` in
  `tests/tickets.api.test.js`.

## 2. Centralized the simulated current-user id (frontend)

- **Files:** `src/frontend/src/constants.js` (added `CURRENT_USER_ID`),
  `src/frontend/src/pages/CreateTicket.jsx`, `src/frontend/src/pages/TicketDetail.jsx`
  (import it instead of redefining).
- **Why:** The constant was duplicated in two files; a single definition is easier to
  change when auth is added later (Stretch).

## Verification

- `npm test` → **31/31 passing** (was 30; +1 regression test).
- `npm run build` (frontend) → succeeds.
- No linter errors.
