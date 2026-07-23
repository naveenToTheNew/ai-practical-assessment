# Acceptance Criteria (Cursor)

Mirror of the root `acceptance-criteria.md`, kept here as persistent context for the
assistant. The root file is the canonical version.

## Core
- [ ] Create a ticket via the UI.
- [ ] View all tickets from the database.
- [ ] Open a ticket detail view.
- [ ] Update ticket fields and reassign.
- [ ] Add comments.
- [ ] Status changes only through valid transitions; invalid ones rejected.
- [ ] Keyword search and status filter work.
- [ ] Data remains available after restart.

## Validation & Errors
- [ ] Backend validation prevents invalid records.
- [ ] Meaningful UI error states; invalid transitions handled clearly.

## Testing & Docs
- [ ] State-machine integration tests pass.
- [ ] README runs from a cold start; no secrets committed.
