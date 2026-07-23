# AI Prompts — Code Review

For each entry: prompt (text/summary), AI response summary, what was accepted,
changed, rejected, and why.

## Phase 6 — AI-assisted review pass

- **Prompt (summary):** Continue to Phase 6 — review the Core backend and frontend for
  correctness, error handling, security, and maintainability; propose fixes and flag
  anything not worth changing.
- **Context provided:** The backend (controllers, services, validators, error handler,
  state machine) and the frontend pages/API client.
- **AI response summary:** Flagged that malformed JSON bodies fell through to a 500,
  a duplicated `CURRENT_USER_ID` constant on the frontend, and lower-priority items
  (LIKE wildcards, dev CORS). Confirmed the state machine is well isolated and covered,
  validation is layered with DB constraints, and no secrets are committed.
- **Accepted / applied:**
  - Handle `entity.parse.failed` as `400 VALIDATION_ERROR` in the error middleware.
  - Centralize `CURRENT_USER_ID` in `constants.js`.
  - Added a regression test for the malformed-JSON case.
- **Rejected (with reasons):**
  - Escaping `LIKE` wildcards / moving to FTS — unnecessary complexity for Core; input
    is parameterized (no injection).
  - Adding a validation library — hand-written validators are sufficient; avoids a new
    dependency (dependency discipline).
  - Global frontend state manager — local state is adequate for three screens.
- **Validation performed:** `npm test` → 31/31 passing; frontend `npm run build`
  succeeds; no linter errors.
