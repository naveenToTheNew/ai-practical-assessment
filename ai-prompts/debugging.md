# AI Prompts — Debugging

For each entry: prompt (text/summary), AI response summary, what was accepted,
changed, rejected, and why.

## Phase 5 — `mime.getType is not a function` in the test suite

- **Prompt (summary):** Every integration test fails with
  `TypeError: mime.getType is not a function` from inside superagent, but the unit tests
  pass. Find the root cause and fix it.
- **Context provided:** The Jest stack trace, `jest.config.js`, and the observation that
  only supertest-based tests fail.
- **AI response summary:** Identified that `getType` exists in `mime@2+` but not
  `mime@1`, so a wrong version was resolving. Suggested `npm ls mime`, which showed
  `mime@1.6.0` hoisted top-level (via express→send) and `mime@2.6.0` nested under
  superagent. Root cause: the absolute path in Jest's `moduleDirectories` made the
  top-level `mime@1` win over superagent's nested `mime@2`.
- **Accepted:** Removing the `moduleDirectories` override and requiring supertest by
  absolute path from the test helper so nested resolution stays correct.
- **What I validated:** `npm ls mime` before/after reasoning; full suite green (30/30)
  after the fix.
- **Rejected:** Forcing a single mime version via `overrides`/dedupe — unnecessary and
  riskier than fixing the resolver configuration that caused it.
- **Full write-up:** `debugging-notes.md` (Issue 1).
