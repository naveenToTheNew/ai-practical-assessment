# UI Flow

Three screens, connected by a simple client-side router. The frontend mirrors the
state machine for UX but relies on the backend to enforce it.

## Navigation map

```
[Ticket List] --click "New Ticket"--> [Create Ticket] --submit--> [Ticket Detail]
      |                                                                  ^
      | click a row                                                      |
      +------------------------------------------------------------------+
```

## 1. Ticket List (`/`)

- **Shows**: table of tickets — title, priority, status, assignee.
- **Controls**:
  - Keyword search box (`q`) — filters by title/description.
  - Status filter dropdown (All / the five statuses).
  - "New Ticket" button.
  - Row click → Ticket Detail.
- **States**:
  - Loading (fetching list).
  - Empty (no tickets, or no matches for search/filter) — friendly empty message, not an error.
  - Error (API/network failure) — banner with retry.

## 2. Create Ticket (`/tickets/new`)

- **Form fields**: title, description, priority (Low/Medium/High), assignee (from
  `GET /api/users`, optional).
- **Behavior**: on submit → `POST /api/tickets`; on success navigate to the new ticket's
  detail; on `400` show inline field errors from the error `details`.
- **States**: idle, submitting, validation-error (inline), error (banner).

## 3. Ticket Detail (`/tickets/:id`)

- **Shows**: all ticket fields, assignee, timestamps, current status.
- **Edit fields**: inline/edit form for title, description, priority, assignee →
  `PATCH /api/tickets/:id`.
- **Status actions**: buttons for **only the allowed next states** based on current
  status (mirrors the FSM):
  - Open → [Start Progress] [Cancel]
  - In Progress → [Resolve] [Cancel]
  - Resolved → [Close]
  - Closed / Cancelled → no status actions (terminal)
  - Each button → `POST /api/tickets/:id/status`; on `409 INVALID_TRANSITION` show a
    clear banner (defensive — shouldn't happen via UI but is handled).
- **Comments**: list (oldest first) + add-comment box → `POST /api/tickets/:id/comments`;
  empty/whitespace rejected with inline message.
- **States**: loading, loaded, saving (edit/status/comment), not-found (`404` → message
  + back link), error (banner).

## Error UX summary

| Backend error | Where it shows |
|---------------|----------------|
| `400 VALIDATION_ERROR` | Inline near the relevant field(s) |
| `409 INVALID_TRANSITION` | Banner on the detail page |
| `404 NOT_FOUND` | Full-page message with a link back to the list |
| network/`500` | Dismissible banner with retry |
