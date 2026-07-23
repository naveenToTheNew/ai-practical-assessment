# Data Model

Relational schema for SQLite. Enums are enforced with `CHECK` constraints and
relationships with `FOREIGN KEY`s (defense in depth alongside app validation).

## Entities & Relationships

```
users 1───* tickets   (tickets.createdBy -> users.id)
users 1───* tickets   (tickets.assignedTo -> users.id, nullable)
tickets 1──* comments  (comments.ticketId -> tickets.id)
users 1───* comments   (comments.createdBy -> users.id)
```

## Enumerations

- **status**: `Open`, `In Progress`, `Resolved`, `Closed`, `Cancelled`
- **priority**: `Low`, `Medium`, `High`
- **role** (users, seeded): `Admin`, `Agent` (assumption; seeded only)

## User (seeded only — no user-management UI)

| Field | Type | Constraints |
|-------|------|-------------|
| id | INTEGER | PK, autoincrement |
| name | TEXT | NOT NULL |
| email | TEXT | NOT NULL, UNIQUE |
| role | TEXT | NOT NULL, CHECK in (`Admin`,`Agent`) |

## Ticket

| Field | Type | Constraints |
|-------|------|-------------|
| id | INTEGER | PK, autoincrement |
| title | TEXT | NOT NULL, length 1..200 |
| description | TEXT | NOT NULL, length 1..5000 |
| priority | TEXT | NOT NULL, CHECK in (`Low`,`Medium`,`High`) |
| status | TEXT | NOT NULL, CHECK in the 5 states, default `Open` |
| assignedTo | INTEGER | NULL, FK -> users.id |
| createdBy | INTEGER | NOT NULL, FK -> users.id |
| createdAt | TEXT | NOT NULL, ISO-8601 (server-set) |
| updatedAt | TEXT | NOT NULL, ISO-8601 (server-set, refreshed on update) |

## Comment

| Field | Type | Constraints |
|-------|------|-------------|
| id | INTEGER | PK, autoincrement |
| ticketId | INTEGER | NOT NULL, FK -> tickets.id |
| message | TEXT | NOT NULL, length 1..5000 (trimmed non-empty) |
| createdBy | INTEGER | NOT NULL, FK -> users.id |
| createdAt | TEXT | NOT NULL, ISO-8601 (server-set) |

## Status State Machine (backend-enforced)

```
Open        -> In Progress | Cancelled
In Progress -> Resolved | Cancelled
Resolved    -> Closed
Closed      -> (terminal)
Cancelled   -> (terminal)
```

Transition table (row = from, allowed targets):

| From \\ To | Open | In Progress | Resolved | Closed | Cancelled |
|-----------|:----:|:-----------:|:--------:|:------:|:---------:|
| Open        | – | ✅ | – | – | ✅ |
| In Progress | – | – | ✅ | – | ✅ |
| Resolved    | – | – | – | ✅ | – |
| Closed      | – | – | – | – | – |
| Cancelled   | – | – | – | – | – |

Any cell not marked ✅ is an invalid transition and must be rejected by the backend
(`409 INVALID_TRANSITION`).

## Indexes (planned)

- `tickets(status)` — supports status filter.
- `comments(ticketId)` — supports loading a ticket's comments.
- Keyword search over `title`/`description` uses `LIKE` for Core (small dataset).

## Seed Data (planned)

- 3–4 users (mix of `Admin`/`Agent`).
- 5–8 tickets spread across statuses and priorities, some assigned/unassigned.
- A few comments on a couple of tickets.
