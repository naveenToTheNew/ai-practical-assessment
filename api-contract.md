# API Contract

_TODO (Phase 2): full endpoint definitions._

Planned endpoints (illustrative):

- `GET /tickets` — list, supports `?q=` keyword search and `?status=` filter
- `POST /tickets` — create
- `GET /tickets/:id` — detail
- `PATCH /tickets/:id` — update fields (title, description, priority, assignee)
- `POST /tickets/:id/status` — status transition (validated against state machine)
- `GET /tickets/:id/comments` — list comments
- `POST /tickets/:id/comments` — add comment
- `GET /users` — seeded users (for assignee selection)

## Endpoint template

## Endpoint:  Method:  Path:  Purpose:

### Request { }

### Response { }

### Validation Rules

### Error Responses
