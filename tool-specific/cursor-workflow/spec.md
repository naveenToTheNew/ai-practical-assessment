# Spec (Cursor)

Spec-driven source of truth for implementation. Update when scope changes; keep
implementation traceable back to these items.

## Functional scope (Core)

1. Create a ticket.
2. List tickets.
3. View ticket details.
4. Update ticket fields (title, description, priority, assignee).
5. Change ticket status through the enforced state machine.
6. Add comments to a ticket.
7. Keyword search and filter by status.
8. Persist all data; data survives restart.
9. Validate required fields; reject invalid input at the backend.
10. Show meaningful error states in the UI.

## Status state machine

```
Open        -> In Progress | Cancelled
In Progress -> Resolved | Cancelled
Resolved    -> Closed
```

## Out of scope (Core)

Authentication, full user CRUD/role management UI, pagination/sorting/multi-filter,
API docs (Swagger), Docker/CI. These are Stretch.

## Definition of done (Core)

All items in `acceptance-criteria.md` checked, state-machine integration tests pass,
README runs from a cold start, no secrets committed.
