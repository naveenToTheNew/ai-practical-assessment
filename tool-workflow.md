# Tool Workflow (Part A: AI Workflow Foundation)

How I use AI (Cursor) as a practical engineering collaborator across the lifecycle —
not as a one-shot code generator. This project is a worked example of the workflow
below; see `ai-prompts/` for the actual prompt history and `tool-specific/cursor-workflow/`
for the persistent context.

## Primary AI Tool Used

Cursor, used in a spec-driven way: persistent project context, spec, tasks, and rules
live in the repo (`tool-specific/cursor-workflow/`), and prompt history is captured per
activity under `ai-prompts/`.

## How I Provide Project Context to the Tool

- Persistent, in-repo context files (`project-context.md`, `spec.md`, `tasks.md`,
  `acceptance-criteria.md`, `cursor-rules-or-instructions.md`) so the assistant reasons
  from the real scope and standards on every request.
- Reference concrete files, entities, and contracts rather than vague prose.
- Keep the highest-risk rules explicit (the status state machine, validation, "no
  secrets") so generated code respects them.

## How I Use AI for Requirement Analysis

Restate the brief in my own words, then have AI help enumerate functional/non-functional
requirements, assumptions, edge cases, and questions for a product owner — and challenge
anything ambiguous rather than silently guessing. Result: `requirements-analysis.md`.

## How I Use AI for Planning and Design

Break work into phases/tasks with a milestone-per-commit plan, then design the
architecture, data model, API contract, UI flow, and test strategy **before** coding,
pressure-testing decisions (e.g. dedicated status endpoint, 409 for invalid transitions).

## How I Use AI for Code Generation

Generate scaffolds and endpoints **from the agreed spec**, in small reviewable steps,
following existing patterns. I read every change and keep the state machine as an
isolated, testable module.

## How I Validate AI-Generated Code

Read the diff, run it, and check it against the acceptance criteria. Smoke-test endpoints
(curl), run the build, and write automated tests for critical logic. I don't trust
generated setup on sight — the Jest config AI first produced was wrong, and running it is
what caught it.

## How I Use AI for Testing

Generate the mandatory state-machine integration tests (valid succeed, invalid rejected,
status unchanged) plus unit and validation/search tests, using an isolated in-memory
database, then confirm they actually fail on bad input. Result: `tests/`, `test-results.md`.

## How I Use AI for Debugging

Give AI the real error and context, form a hypothesis, and validate the fix with
evidence (e.g. `npm ls mime` to confirm a version conflict). Documented in
`debugging-notes.md`.

## How I Use AI for Code Review

Run an AI-assisted review for correctness/security/maintainability, apply worthwhile
fixes, and record what I rejected and why. Result: `code-review-notes.md`,
`review-fixes.md`.

## What Information I Avoid Sharing Unnecessarily With AI Tools

- No secrets, credentials, tokens, or real customer data.
- No `.env` values; only `.env.example` placeholders are versioned.
- Share only the minimal code/context needed for the task at hand.

## How I Would Reuse This Workflow in a Real Project

Keep persistent project context and standards in-repo (as in
`tool-specific/cursor-workflow/`); plan before implementing; commit per milestone; log
notable AI interactions (accepted/changed/rejected) so decisions stay traceable; and
treat every AI output as a proposal to validate, not an answer to paste.
