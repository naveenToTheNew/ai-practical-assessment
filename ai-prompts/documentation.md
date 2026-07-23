# AI Prompts — Documentation

For each entry: prompt (text/summary), AI response summary, what was accepted,
changed, rejected, and why.

## Phase 6 — README hardening

- **Prompt (summary):** Harden the README so the project runs from a cold start and
  reflects the finished Core (setup, tests, endpoints, status lifecycle).
- **AI response summary:** Updated the tech stack to the actual dependencies, added the
  backend-enforced status lifecycle diagram, a Tests section (in-memory DB, 31 passing),
  and an API endpoints table linking to `api-contract.md`.
- **Accepted:** All of the above.
- **Validation performed:** Followed the documented steps end to end during earlier
  phases (install → migrate → seed → run; dev proxy; `npm test`).
