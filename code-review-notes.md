# Code Review Notes

An AI-assisted review pass over the Core backend and frontend, followed by a manual
judgment call on each suggestion. Applied fixes are tracked in `review-fixes.md`.

## AI-Assisted Review Summary

Asked the assistant to review for correctness, error handling, security, and
maintainability. Notable findings:

1. **Malformed JSON returned 500.** A bad request body (invalid JSON) thrown by
   `express.json()` was not handled by the error middleware, so it fell through to a
   generic `500 INTERNAL_ERROR` instead of a client `400`. — **Fixed.**
2. **Duplicated `CURRENT_USER_ID` constant** in `CreateTicket.jsx` and
   `TicketDetail.jsx`. Minor maintainability smell. — **Fixed** (centralized in
   `constants.js`).
3. **`LIKE` wildcards in keyword search.** User input flows into a `LIKE %q%` pattern;
   `%`/`_` are treated as wildcards. Reviewed as acceptable for Core (parameterized, so
   no injection; only affects match breadth on a small dataset). — **Kept.**
4. **CORS in dev.** The dev setup uses a Vite proxy, so CORS isn't exercised locally;
   the allow-list is still explicit and origin-scoped (not `*`). — **Kept.**

## My Review Observations

- The status state machine is correctly the single authority for transitions
  (`domain/statusMachine.js`), enforced in the service layer and covered by tests —
  the highest-risk logic is well isolated.
- Validation happens at the API boundary and is backed by DB `CHECK`/`FOREIGN KEY`
  constraints (defense in depth), and constraint violations are mapped to `400`.
- Errors use one consistent envelope with typed codes, which the frontend maps to
  inline field errors vs. banners.
- Secrets: only `.env.example` is committed; the real `.env` and the SQLite file are
  git-ignored. No credentials in code.

## Changes Made After Review

See `review-fixes.md` for specifics. Summary:
- Handle malformed-JSON bodies as `400 VALIDATION_ERROR`.
- Centralize the simulated current-user id in the frontend.
- Added a regression test for the malformed-JSON case (now 31 tests, all passing).

## Suggestions Rejected (and why)

- **Escape `LIKE` wildcards / switch to FTS.** Rejected for Core — adds complexity with
  no real benefit at this scale; input is already parameterized (no injection risk).
- **Introduce a validation library (e.g. zod/joi).** Rejected — the hand-written
  validators are small, explicit, and sufficient for Core; adding a dependency isn't
  justified (dependency discipline).
- **Add a global frontend state manager.** Rejected — local state is adequate for three
  screens.
