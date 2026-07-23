# API Contract

Base URL: `/api`. All requests/responses are JSON. Timestamps are ISO-8601 strings.

## Conventions

- Success: `2xx` with the resource(s) as the body.
- Error shape (all non-2xx):

```json
{ "error": { "code": "VALIDATION_ERROR", "message": "Human readable", "details": [] } }
```

Error codes: `VALIDATION_ERROR` (400), `INVALID_TRANSITION` (409),
`NOT_FOUND` (404), `INTERNAL_ERROR` (500).

---

## Users

### GET /api/users
List seeded users (for assignee selection).

- **Response 200**
```json
[ { "id": 1, "name": "Asha", "email": "asha@example.com", "role": "Agent" } ]
```

---

## Tickets

### GET /api/tickets
List tickets with optional keyword search and status filter.

- **Query params**
  - `q` (optional) — case-insensitive substring match on `title` + `description`.
  - `status` (optional) — one of the five statuses; filters exactly.
- **Response 200**
```json
[
  {
    "id": 1, "title": "Login fails", "description": "500 on submit",
    "priority": "High", "status": "Open",
    "assignedTo": 2, "createdBy": 1,
    "createdAt": "2026-07-23T10:00:00.000Z", "updatedAt": "2026-07-23T10:00:00.000Z"
  }
]
```
- **Errors**: `400` if `status` is not a valid enum value.

### POST /api/tickets
Create a ticket (starts in `Open`).

- **Request**
```json
{
  "title": "Login fails",
  "description": "Users get a 500 on submit",
  "priority": "High",
  "assignedTo": 2,
  "createdBy": 1
}
```
- **Validation**
  - `title`: required, 1..200 chars.
  - `description`: required, 1..5000 chars.
  - `priority`: required, in `Low|Medium|High`.
  - `createdBy`: required, existing user id.
  - `assignedTo`: optional, existing user id if present.
  - `status` is **not** accepted on create (always `Open`).
- **Response 201**: the created ticket.
- **Errors**: `400 VALIDATION_ERROR`, `404 NOT_FOUND` (unknown user).

### GET /api/tickets/:id
Get a single ticket.

- **Response 200**: the ticket. **Errors**: `404 NOT_FOUND`.

### PATCH /api/tickets/:id
Update editable fields. **Does not** change status (use the status endpoint).

- **Request** (any subset)
```json
{ "title": "…", "description": "…", "priority": "Medium", "assignedTo": 3 }
```
- **Validation**: same field rules as create; `assignedTo` may be `null` to unassign;
  `status` is rejected here.
- **Response 200**: the updated ticket (with refreshed `updatedAt`).
- **Errors**: `400`, `404`. (See Q1: editing terminal-state tickets — assumed allowed
  for Core; revisit if product owner disagrees.)

### POST /api/tickets/:id/status
Change status through the enforced state machine.

- **Request**
```json
{ "status": "In Progress" }
```
- **Behavior**: loads current status, calls `statusMachine.assertTransition(current, next)`.
- **Response 200**: the updated ticket.
- **Errors**
  - `400 VALIDATION_ERROR` — `status` missing or not a valid enum value.
  - `409 INVALID_TRANSITION` — not allowed by the state machine (e.g. `Open -> Resolved`,
    or any transition out of `Closed`/`Cancelled`).
  - `404 NOT_FOUND` — ticket does not exist.

---

## Comments

### GET /api/tickets/:id/comments
List comments for a ticket, oldest first.

- **Response 200**
```json
[ { "id": 5, "ticketId": 1, "message": "Investigating", "createdBy": 2,
    "createdAt": "2026-07-23T10:05:00.000Z" } ]
```
- **Errors**: `404 NOT_FOUND` (unknown ticket).

### POST /api/tickets/:id/comments
Add a comment.

- **Request**
```json
{ "message": "Root cause found", "createdBy": 2 }
```
- **Validation**: `message` required, non-empty after trim, ≤ 5000; `createdBy`
  existing user; ticket must exist.
- **Response 201**: the created comment.
- **Errors**: `400`, `404`.

---

## Endpoint summary

| Method | Path | Purpose |
|--------|------|---------|
| GET | /api/users | List seeded users |
| GET | /api/tickets | List + search (`q`) + filter (`status`) |
| POST | /api/tickets | Create ticket |
| GET | /api/tickets/:id | Ticket detail |
| PATCH | /api/tickets/:id | Update fields / reassign |
| POST | /api/tickets/:id/status | Status transition (state machine) |
| GET | /api/tickets/:id/comments | List comments |
| POST | /api/tickets/:id/comments | Add comment |
