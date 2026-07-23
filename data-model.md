# Data Model

_TODO (Phase 2): finalize types, constraints, and relationships._

## User (seeded only — no user-management UI)

- `id`, `name`, `email`, `role`

## Ticket

- `id`, `title`, `description`, `priority`, `status`, `assignedTo`, `createdBy`,
  `createdAt`, `updatedAt`

## Comment

- `id`, `ticketId`, `message`, `createdBy`, `createdAt`

## Status State Machine (backend-enforced)

```
Open        -> In Progress | Cancelled
In Progress -> Resolved | Cancelled
Resolved    -> Closed
```

Invalid transitions are rejected by the backend and surfaced clearly in the UI.
