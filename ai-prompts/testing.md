# AI Prompts — Testing

For each entry: prompt (text/summary), AI response summary, what was accepted,
changed, rejected, and why.

## Phase 5 — State-machine tests (mandatory tier)

- **Prompt (summary):** Continue to Phase 5 — write the mandatory integration tests
  proving the status state machine (valid transitions succeed, invalid rejected),
  through the API, plus supporting validation/search tests and unit tests for the pure
  state machine.
- **Context provided:** `test-strategy.md`, the backend API, the `statusMachine` module,
  and the `setDb()` test hook added in Phase 3.
- **AI response summary:** Set up Jest + supertest with a test helper that builds an
  **isolated in-memory SQLite** database (schema applied, two seeded users) per test and
  points the app's connection at it. Wrote three suites: FSM integration (data-driven
  valid/invalid cases + status validation), a lightweight tickets API suite
  (create validation + search/filter), and pure unit tests for the state machine.
- **Accepted:** In-memory DB per test for isolation; data-driven `test.each` cases
  covering every edge of the transition table, including terminal states and same-state
  no-ops; re-fetching after each transition to assert persistence and that rejected
  transitions leave status unchanged.
- **Changed / decided:**
  - Placed tests in the repo-root `tests/` folder (per the required structure) while
    running them with the backend package's dependencies.
  - After hitting a dependency-resolution bug (see below), resolved supertest by
    absolute path from the helper rather than overriding Jest `moduleDirectories`.
- **Rejected:** Frontend/component tests and auth tests (out of Core scope per
  `test-strategy.md`).
- **Validation performed:** `npm test` → **30/30 passing** in ~0.85s.

### Debugging during testing

- **Prompt (summary):** All integration tests fail with
  `TypeError: mime.getType is not a function` — diagnose and fix.
- **AI response summary:** Traced it to a `mime@1` vs `mime@2` resolution conflict caused
  by an absolute path in Jest `moduleDirectories`, and proposed removing the override +
  requiring supertest by absolute path.
- **Outcome:** Fix applied and verified; full write-up in `debugging-notes.md`.
