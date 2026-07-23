# Final AI Usage Summary

A concise end-to-end account of how AI (Cursor) was used across the lifecycle, with
pointers to evidence in the repo.

## Approach

Spec-driven, phase by phase, with a **commit per milestone** so the history reads as the
story of the work. Persistent context, spec, tasks, and rules live in
`tool-specific/cursor-workflow/`; prompt history is grouped by activity in `ai-prompts/`.

## By lifecycle stage

| Stage | What AI did | Evidence |
|-------|-------------|----------|
| Requirement analysis | Rephrased the brief; enumerated FRs/NFRs, assumptions, edge cases, PO questions | `requirements-analysis.md`, `ai-prompts/planning.md` |
| Planning | Phase plan, task breakdown, acceptance criteria | `implementation-plan.md`, `acceptance-criteria.md` |
| Design | Architecture, data model, API contract, UI flow, test strategy | `design-notes.md`, `data-model.md`, `api-contract.md`, `ui-flow.md`, `ai-prompts/design.md` |
| Implementation | Schema + seed, layered Express API, React UI | `src/`, `database/`, `ai-prompts/implementation.md` |
| Testing | State-machine integration tests + unit + validation/search | `tests/`, `test-results.md`, `ai-prompts/testing.md` |
| Debugging | Diagnosed the `mime@1` vs `mime@2` test failure | `debugging-notes.md`, `ai-prompts/debugging.md` |
| Code review | AI-assisted review; applied fixes; rejected some with reasons | `code-review-notes.md`, `review-fixes.md`, `ai-prompts/code-review.md` |
| Documentation | README hardening, artifacts | `README.md`, `ai-prompts/documentation.md` |

## How AI output was validated

Read every change; smoke-tested endpoints via curl; ran the frontend build and dev
proxy; wrote/ran automated tests (**31 passing**); checked dependency versions with
`npm ls` during debugging.

## Responsible use

No secrets or real data shared or committed — only `.env.example` placeholders; the
SQLite file and `node_modules` are git-ignored. Shared only the minimal context needed.

## Key commits

- `fc759f1` scaffold + Cursor workflow
- `a840020` requirements & acceptance criteria
- `a62d581` design & contracts
- `a10ff7c` database + backend API
- `173e452` React frontend
- `30838df` state-machine tests + debugging notes
- `a8663eb` review fixes + README

## Honest note

The most useful AI moment was not code generation but **debugging**: turning an opaque
`mime.getType is not a function` error into a specific resolution-config fix. The clearest
lesson was that AI-proposed setup (the Jest config) must be run and verified — it was
wrong at first, and verifying it is what caught the problem.
