# Requirement Analysis

## Selected Project Option

**Support Ticket Management System** — Core (mandatory) tier, backend-heavy option.

A small internal tool where staff create support tickets, keep them updated, discuss
them via comments, find them via search/filter, and move them through a controlled
status lifecycle. Users are seeded (no user-management UI in Core).

## My Understanding (in your own words)

The system tracks **tickets** raised by internal users. Each ticket has descriptive
fields (title, description, priority), an owner (`createdBy`), an optional assignee
(`assignedTo`), timestamps, and a **status** that reflects where it sits in its
lifecycle. People collaborate on a ticket by adding **comments**.

The heart of the exercise is that a ticket's status cannot change arbitrarily — it must
follow an explicit **state machine**, and those rules are enforced on the **backend**
(not just hidden in the UI). Everything is persisted so data survives a restart, the
backend rejects invalid input, and the UI shows clear error states.

In short: a simple CRUD-style app whose one piece of real engineering judgment is a
correctly enforced, well-tested status workflow.

## Functional Requirements

**Tickets**
- FR1 — Create a ticket with title, description, priority, and assignee.
- FR2 — List all tickets (persisted, read from the database).
- FR3 — View a single ticket's details.
- FR4 — Update ticket fields: title, description, priority, assignee (reassign).
- FR5 — Change a ticket's status **only** via valid state-machine transitions.

**Comments**
- FR6 — Add a comment (message) to a ticket, attributed to a user.
- FR7 — View a ticket's comments in order.

**Search / filter**
- FR8 — Keyword search across tickets (at least title/description).
- FR9 — Filter tickets by status.

**Data / validation / errors**
- FR10 — Persist all data; it survives a server restart.
- FR11 — Validate required fields and enum values on the backend; reject invalid input.
- FR12 — Surface meaningful error states in the UI (validation + invalid transitions).

**Users**
- FR13 — Users are seeded (id, name, email, role) and selectable as assignees; no
  user-management UI required in Core.

### Status state machine (backend-enforced)

```
Open        -> In Progress | Cancelled
In Progress -> Resolved | Cancelled
Resolved    -> Closed
```

- `Cancelled` and `Closed` are **terminal** states (no outgoing transitions).
- Any transition not listed above is invalid and must be rejected by the backend
  with a clear error; the frontend must handle it gracefully.

## Non-Functional Requirements

- NFR1 — **Persistence:** relational store (SQLite); schema + seed scripts versioned.
- NFR2 — **Reproducibility:** app runs from the README on a clean checkout (install →
  migrate → seed → run).
- NFR3 — **Validation integrity:** backend is the source of truth for validity;
  the UI must never be the only guard.
- NFR4 — **Security:** no secrets committed; only `.env.example` placeholders.
- NFR5 — **Maintainability:** clear separation of concerns (routes / logic / data),
  consistent error responses.
- NFR6 — **Testability:** state-machine logic isolated enough to test via integration
  tests (valid succeed, invalid rejected).
- NFR7 — **Usability:** clear feedback for success and failure in the UI.

## Assumptions

- A1 — No authentication in Core; a "current user" is simulated (e.g. a seeded user id)
  for `createdBy`/comment attribution.
- A2 — Priority is a fixed enum (assumed: `Low`, `Medium`, `High`; final list in design).
- A3 — Status values are exactly: `Open`, `In Progress`, `Resolved`, `Closed`,
  `Cancelled`.
- A4 — New tickets start in `Open`.
- A5 — Keyword search is case-insensitive substring match over title + description.
- A6 — Single-user local usage; no concurrency/locking concerns for Core.
- A7 — Timestamps (`createdAt`, `updatedAt`) are server-generated.
- A8 — Comments are append-only in Core (no edit/delete).
- A9 — Reassignment must target an existing seeded user.

## Clarifications (questions for a product owner)

- Q1 — Can a ticket be reassigned/edited after it reaches a terminal state
  (`Closed`/`Cancelled`), or should it become read-only?
- Q2 — Should `Cancelled` be reachable from `Resolved`, or only from `Open`/`In Progress`
  (current spec: only the latter)?
- Q3 — Is a reason/comment required when cancelling or resolving a ticket?
- Q4 — Should search also cover comments and assignee name, or only ticket fields?
- Q5 — Are there role-based restrictions on who can change status or reassign?
  (Assumed no for Core.)
- Q6 — Is there an expected default sort order for the ticket list (e.g. newest first)?

## Edge Cases

- EC1 — Invalid status transition (e.g. `Open -> Resolved`, or any transition out of a
  terminal state) → backend 4xx, UI shows a clear message.
- EC2 — Missing required fields on create/update → backend rejects with field errors.
- EC3 — Invalid enum value for status or priority → rejected.
- EC4 — Assigning to a non-existent user id → rejected.
- EC5 — Creating/commenting on a non-existent ticket id → 404.
- EC6 — Empty or whitespace-only comment message → rejected.
- EC7 — Search with no matches → empty list, not an error.
- EC8 — Search/filter combined (keyword + status) → both applied.
- EC9 — Very long title/description → length validation (bounds set in design).
- EC10 — Data persists and is identical after a server restart.
