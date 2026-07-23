# Acceptance Criteria

## Core

- [ ] A user can create a ticket via the UI.
- [ ] A user can view all tickets from the database.
- [ ] A user can open a ticket detail view.
- [ ] A user can update ticket fields and reassign.
- [ ] A user can add comments.
- [ ] Status changes only through valid transitions; invalid ones are rejected.
- [ ] Keyword search and status filter work.
- [ ] Data remains available after restart.

## Validation

- [ ] Backend validation prevents invalid records (required fields, enums).

## Error Handling

- [ ] Meaningful error states shown in the UI.
- [ ] Invalid status transitions rejected by backend and handled clearly in frontend.

## Testing

- [ ] State-machine integration tests pass (valid succeed, invalid rejected).

## Documentation

- [ ] README setup instructions work from a cold start.
- [ ] No secrets committed to the repo.
