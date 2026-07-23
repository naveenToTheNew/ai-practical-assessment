# Acceptance Criteria

Derived from the Core requirements (see `requirements-analysis.md`). Each item is a
checkable outcome; the state-machine items are the signature judgment piece.
Status: **all Core criteria met** (verified via the running app and `npm test`).

## Core

- [x] A user can create a ticket via the UI (starts in `Open`).
- [x] A user can view all tickets, read from the database.
- [x] A user can open a ticket detail view.
- [x] A user can update ticket fields (title, description, priority) and reassign to a seeded user.
- [x] A user can add comments to a ticket and see them in order.
- [x] Status changes only through valid transitions:
  - [x] `Open -> In Progress` succeeds
  - [x] `Open -> Cancelled` succeeds
  - [x] `In Progress -> Resolved` succeeds
  - [x] `In Progress -> Cancelled` succeeds
  - [x] `Resolved -> Closed` succeeds
  - [x] Any other transition (e.g. `Open -> Resolved`, or out of `Closed`/`Cancelled`) is rejected
- [x] Keyword search returns matching tickets (case-insensitive, title/description).
- [x] Status filter returns only tickets in the selected status.
- [x] Keyword + status filter can be combined.
- [x] Data remains available after a server restart.

## Validation

- [x] Required fields on create are enforced by the backend (reject with field errors).
- [x] Invalid enum values (status, priority) are rejected.
- [x] Assigning to a non-existent user is rejected.
- [x] Empty/whitespace-only comment messages are rejected.

## Error Handling

- [x] Invalid status transitions are rejected by the backend (4xx) and shown clearly in the UI.
- [x] Actions on a non-existent ticket return 404 and are handled in the UI.
- [x] Network/API errors surface a meaningful message rather than failing silently.

## Testing

- [x] Integration tests prove valid transitions succeed and invalid transitions are rejected.

## Documentation

- [x] README setup instructions work from a cold start (install → migrate → seed → run).
- [x] No secrets committed to the repo (only `.env.example` placeholders).
