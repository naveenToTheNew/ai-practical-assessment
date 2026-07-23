# Reflection

## What I Built

A Core **Support Ticket Management System**: a React (Vite) frontend, a Node.js/Express
REST API, and a SQLite database. Users can create, list, view, update, reassign, comment
on, search, and filter tickets, and progress them through a **backend-enforced status
state machine**. Data persists across restarts, the backend validates and rejects
invalid input, and the UI shows meaningful error states.

## How I Used AI (across the lifecycle)

I used Cursor in a **spec-driven** way rather than as a code vending machine. Persistent
project context, a spec, task list, and rules live in `tool-specific/cursor-workflow/`,
and I worked phase by phase with a commit per milestone:

- **Requirements:** rephrased the brief in my own words, enumerated functional/
  non-functional requirements, assumptions, edge cases, and product-owner questions.
- **Design:** settled the architecture, data model, API contract, UI flow, and test
  strategy before writing code.
- **Implementation:** generated the schema, seed, and layered backend, then the React UI,
  reviewing each change against the spec.
- **Testing:** wrote the mandatory state-machine integration tests plus unit and
  validation/search tests.
- **Debugging:** diagnosed a real dependency-resolution failure in the test setup.
- **Review:** ran an AI-assisted review, applied worthwhile fixes, and recorded rejected
  suggestions with reasons.

Prompt history is grouped by activity under `ai-prompts/`.

## What AI Helped With Most

- Turning the brief into structured artifacts quickly (requirements, contracts, tests).
- Scaffolding the layered backend and the React pages consistently.
- Diagnosing the `mime.getType is not a function` test failure — connecting the symptom
  to a `mime@1` vs `mime@2` resolution conflict and proposing a minimal fix.

## What AI Got Wrong

- The initial Jest configuration used a `moduleDirectories` override that broke nested
  package resolution and made **every** integration test fail. AI proposed the config
  originally, and also helped fix it — a good reminder that generated setup needs to be
  run and verified, not trusted on sight.

## How I Validated AI Output

- Read every change before accepting it.
- Smoke-tested all endpoints via curl during implementation.
- Ran the frontend production build and verified the dev proxy served live data.
- Wrote and ran automated tests (**31 passing**), including explicit checks that invalid
  transitions are rejected and leave status unchanged.
- Verified dependency versions with `npm ls` while debugging.

## What I Would Improve Next

- Add frontend component tests and more API edge-case coverage.
- Consider Stretch items: authentication + protected routes, pagination/sorting, and
  OpenAPI docs.
- Add a small CI workflow to run tests on push, and Docker for one-command setup.

## Reusable Workflow (prompts, rules, specs, templates)

The Cursor context/spec/rules in `tool-specific/cursor-workflow/` and the per-activity
prompt logs in `ai-prompts/` are reusable on a real project: keep persistent context and
standards in-repo, plan before implementing, commit per milestone, and log notable AI
interactions (accepted/changed/rejected) so decisions stay traceable.
