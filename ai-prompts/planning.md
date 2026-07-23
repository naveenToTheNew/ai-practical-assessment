# AI Prompts — Planning

Prompt history for planning activities. For each entry: prompt (text/summary),
AI response summary, what was accepted, changed, rejected, and why.

---

## Phase 0 — Read assessment & build phase-wise plan

- **Prompt (summary):** Read the assessment brief (`JS - AI_Assesment_Project.docx`)
  and produce a phase-wise plan to review before executing.
- **Context provided:** The full assessment document; the empty workspace.
- **AI response summary:** Extracted requirements (Support Ticket Management System,
  Core vs Stretch, mandatory lifecycle artifacts, required repo structure) and
  proposed a Phase 0–7 plan with a per-milestone commit strategy.
- **Accepted:** The phase breakdown and commit-per-milestone approach.
- **Changed / decided:** Locked defaults — React (Vite) + Node/Express + SQLite,
  Core-first, Stretch deferred, auth out of scope for Core.
- **Rejected:** None yet.

## Phase 0 — Scaffold decision

- **Prompt (summary):** Start Phase 0 and commit as we go.
- **AI response summary:** Initialized git, added the GitHub remote, created the
  required repository structure and lifecycle document stubs, Cursor workflow docs,
  and prompt-history logs.
- **Accepted:** Full required folder/file layout from the brief.
- **Notes:** Stubs marked `TODO (Phase N)` to be filled in their respective phases.

## Phase 1 — Requirement analysis & acceptance criteria

- **Prompt (summary):** Continue to Phase 1 — produce the requirement analysis and
  finalize acceptance criteria for the Support Ticket Management System (Core).
- **Context provided:** The assessment brief's Core entities/features/state machine,
  plus the locked stack decisions from Phase 0.
- **AI response summary:** Drafted `requirements-analysis.md` (understanding in own
  words, 13 functional + 7 non-functional requirements, 9 assumptions, 6 product-owner
  clarifications, 10 edge cases) and rewrote `acceptance-criteria.md` as explicit,
  checkable outcomes with per-transition state-machine checks.
- **Accepted:** The functional/NFR breakdown and edge-case list.
- **Changed / decided:** Made assumptions explicit rather than leaving them implicit —
  e.g. new tickets start in `Open`; `Closed`/`Cancelled` are terminal; priority enum
  assumed `Low/Medium/High` pending design; search is case-insensitive substring over
  title+description. Raised open questions (terminal-state edits, cancel-from-resolved,
  search scope) as product-owner clarifications instead of guessing silently.
- **Rejected:** Adding role-based permissions to Core (kept as Stretch/assumption A5).
