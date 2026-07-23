# Test Results

## How to run

```bash
cd src/backend
npm install
npm test          # jest --runInBand
```

Tests use an isolated in-memory SQLite database per test (see
`tests/helpers/testApp.js`), so they are deterministic and do not touch the dev data.

## Summary

```
Test Suites: 3 passed, 3 total
Tests:       30 passed, 30 total
Time:        ~0.85 s
```

| Suite | Focus | Tests |
|-------|-------|:-----:|
| `tests/statusMachine.integration.test.js` | State machine through the API (mandatory tier) | 17 |
| `tests/tickets.api.test.js` | Create validation + search/filter | 8 |
| `tests/statusMachine.unit.test.js` | Pure state-machine functions | 5 |

## State machine — integration (the signature tier)

Valid transitions (each returns 200 and persists):
- ✓ Open → In Progress
- ✓ Open → Cancelled
- ✓ In Progress → Resolved
- ✓ In Progress → Cancelled
- ✓ Resolved → Closed

Invalid transitions (each returns 409 `INVALID_TRANSITION`, status unchanged):
- ✓ Open → Resolved
- ✓ Open → Closed
- ✓ Open → Open (same-state no-op)
- ✓ In Progress → Closed
- ✓ In Progress → Open
- ✓ Resolved → In Progress
- ✓ Resolved → Cancelled
- ✓ Cancelled → In Progress (terminal)
- ✓ Closed → Open (terminal)

Status validation:
- ✓ missing status → 400 VALIDATION_ERROR
- ✓ invalid enum status → 400 VALIDATION_ERROR
- ✓ status change on unknown ticket → 404 NOT_FOUND

## Tickets API — validation & search/filter

- ✓ rejects missing required fields (with field-level details)
- ✓ rejects an invalid priority enum
- ✓ rejects assigning to a non-existent user
- ✓ rejects setting status on create
- ✓ keyword search matches title/description (case-insensitive)
- ✓ status filter returns only matching tickets
- ✓ invalid status filter → 400
- ✓ no matches returns an empty array, not an error

## State machine — unit

- ✓ allowed-transitions table matches the spec
- ✓ every valid edge is allowed
- ✓ same-state transitions rejected
- ✓ transitions out of terminal states rejected
- ✓ unknown statuses rejected

## Notes

- A dependency-resolution issue surfaced while wiring the first run
  (`mime.getType is not a function`); root cause and fix are documented in
  `debugging-notes.md`.
