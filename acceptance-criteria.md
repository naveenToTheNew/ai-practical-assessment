# Acceptance Criteria

Derived from the Core requirements (see `requirements-analysis.md`). Each item is a
checkable outcome; the state-machine items are the signature judgment piece.

## Core

- [ ] A user can create a ticket via the UI (starts in `Open`).
- [ ] A user can view all tickets, read from the database.
- [ ] A user can open a ticket detail view.
- [ ] A user can update ticket fields (title, description, priority) and reassign to a seeded user.
- [ ] A user can add comments to a ticket and see them in order.
- [ ] Status changes only through valid transitions:
  - [ ] `Open -> In Progress` succeeds
  - [ ] `Open -> Cancelled` succeeds
  - [ ] `In Progress -> Resolved` succeeds
  - [ ] `In Progress -> Cancelled` succeeds
  - [ ] `Resolved -> Closed` succeeds
  - [ ] Any other transition (e.g. `Open -> Resolved`, or out of `Closed`/`Cancelled`) is rejected
- [ ] Keyword search returns matching tickets (case-insensitive, title/description).
- [ ] Status filter returns only tickets in the selected status.
- [ ] Keyword + status filter can be combined.
- [ ] Data remains available after a server restart.

## Validation

- [ ] Required fields on create are enforced by the backend (reject with field errors).
- [ ] Invalid enum values (status, priority) are rejected.
- [ ] Assigning to a non-existent user is rejected.
- [ ] Empty/whitespace-only comment messages are rejected.

## Error Handling

- [ ] Invalid status transitions are rejected by the backend (4xx) and shown clearly in the UI.
- [ ] Actions on a non-existent ticket return 404 and are handled in the UI.
- [ ] Network/API errors surface a meaningful message rather than failing silently.

## Testing

- [ ] Integration tests prove valid transitions succeed and invalid transitions are rejected.

## Documentation

- [ ] README setup instructions work from a cold start (install → migrate → seed → run).
- [ ] No secrets committed to the repo (only `.env.example` placeholders).
