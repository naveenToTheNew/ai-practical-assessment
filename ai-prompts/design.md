# AI Prompts — Design

For each entry: prompt (text/summary), AI response summary, what was accepted,
changed, rejected, and why.

## Phase 2 — System design & contracts

- **Prompt (summary):** Continue to Phase 2 — design the architecture, data model, API
  contract, UI flow, and test strategy for the Core Support Ticket Management System.
- **Context provided:** `requirements-analysis.md` (FRs/NFRs, assumptions, edge cases),
  `acceptance-criteria.md`, and the locked stack (React + Node/Express + SQLite).
- **AI response summary:** Produced a three-tier architecture with a layered backend
  (routes → controllers → services → data access) and an isolated pure
  `statusMachine` module; a relational schema with `CHECK`/`FOREIGN KEY` constraints as
  defense-in-depth; a full REST contract with a consistent error envelope; a
  three-screen UI flow; and a test strategy centered on API-level state-machine
  integration tests.
- **Accepted:** Layered backend with the state machine as a separate testable module;
  consistent JSON error shape with typed codes (`VALIDATION_ERROR`,
  `INVALID_TRANSITION`, `NOT_FOUND`).
- **Changed / decided:**
  - Chose `better-sqlite3` (synchronous, simplest local setup) over an async driver/ORM
    to keep Core minimal — no new heavy dependency justified.
  - Status changes get a **dedicated endpoint** (`POST /tickets/:id/status`) rather than
    overloading `PATCH`, so transition rules have one clear entry point; `PATCH` rejects
    `status`.
  - Mapped invalid transitions to **409** (conflict with current state) rather than 400,
    to distinguish "malformed request" from "not allowed right now".
  - Added DB-level enum/FK constraints as defense in depth behind app validation.
  - Treated same-state transitions (e.g. `Open -> Open`) as invalid per the FSM table.
- **Rejected:** Introducing an ORM (Prisma/Sequelize) and a global frontend state
  library — unnecessary for Core scope and would add dependencies without clear benefit.
- **Open items surfaced to design:** priority enum fixed as `Low/Medium/High`; role enum
  `Admin/Agent`; terminal-state editability left as an open product question (Q1).
