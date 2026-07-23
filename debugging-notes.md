# Debugging Notes

## Issue 1 — `TypeError: mime.getType is not a function` when running the integration tests

### Problem

The first run of the Jest suite failed **every** integration test (25 failing, 5
passing) with the same error, thrown from inside supertest/superagent:

```
TypeError: mime.getType is not a function
  at Test.getType [as type] (node_modules/superagent/src/node/index.js:350:38)
```

The pure unit tests (which don't use supertest) passed, so the app code itself was fine
— the failure was in the test HTTP layer.

### How I Investigated

- Noticed the error came from `superagent` calling `mime.getType`, which exists in
  `mime@2+` but **not** in `mime@1` (that version exposes `mime.lookup`). So a wrong
  `mime` version was being resolved.
- Inspected the dependency tree:

  ```
  npm ls mime
  ├─┬ express@4 › send@0.19 › mime@1.6.0     (hoisted to top-level node_modules/mime)
  └─┬ supertest@7 › superagent@10 › mime@2.6.0 (nested under superagent/node_modules)
  ```

- Realized my `jest.config.js` set
  `moduleDirectories: ['node_modules', '<abs>/src/backend/node_modules']`. Adding an
  **absolute** node_modules path makes Jest search that directory for *every* module at
  every level, so when superagent did `require('mime')` Jest matched the **top-level
  `mime@1`** before superagent's correctly nested `mime@2`.

### How AI Helped

Used the assistant to read the stack trace, connect `getType` to the mime major-version
difference, and reason that the custom `moduleDirectories` entry was overriding npm's
normal nested resolution — then to choose the least-invasive fix.

### What I Validated

- The two `mime` versions and their dependents via `npm ls mime` (top-level 1.6.0,
  nested 2.6.0 under superagent) — confirming the resolver, not the install, was wrong.
- That removing the override and requiring supertest by absolute path made superagent
  resolve its own nested `mime@2` again.

### Final Fix

- Removed the `moduleDirectories` override from `src/backend/jest.config.js` (kept only
  `roots` + `testMatch`).
- Resolved `supertest` by **absolute path** from the test helper
  (`tests/helpers/testApp.js`), so its nested dependencies resolve correctly:

  ```js
  const request = require(path.join(BACKEND, 'node_modules/supertest'));
  ```

  Test files now import `request` from the helper instead of `require('supertest')`.

Result: **30/30 tests pass** in ~0.85s. See `test-results.md`.
