# Tool Workflow (Part A: AI Workflow Foundation)

How I use AI (Cursor) as a practical engineering collaborator across the lifecycle —
not as a one-shot code generator.

## Primary AI Tool Used

Cursor, used in a spec-driven way: persistent project context and rules live in the
repo (`tool-specific/cursor-workflow/`), and prompt history is captured under
`ai-prompts/`.

## How I Provide Project Context to the Tool

- Persistent context files in `tool-specific/cursor-workflow/` (project-context, spec,
  tasks, acceptance-criteria, rules) so the assistant reasons from the actual scope.
- Reference concrete files/entities rather than vague descriptions.
- Keep the status state machine and validation rules explicit so generated code
  respects them.

## How I Use AI for Requirement Analysis

_TODO (Phase 1): rephrasing requirements in my own words, surfacing edge cases,
listing product-owner questions, separating functional vs non-functional needs._

## How I Use AI for Planning and Design

_TODO (Phase 1–2): breaking work into tasks/milestones, drafting the data model, API
contract, and UI flow, and pressure-testing the state-machine design._

## How I Use AI for Code Generation

_TODO (Phase 3–4): generating scaffolds and endpoints from the agreed spec, then
reviewing and adjusting rather than accepting blindly._

## How I Validate AI-Generated Code

_TODO: reading every change, running it, checking against acceptance criteria, and
writing tests for critical logic (state machine)._

## How I Use AI for Testing

_TODO (Phase 5): generating integration tests for valid/invalid transitions and
edge cases, then verifying they actually fail on bad input._

## How I Use AI for Debugging

_TODO (Phase 5): pasting real errors with context, forming hypotheses, and validating
fixes — captured in debugging-notes.md._

## How I Use AI for Code Review

_TODO (Phase 6): AI-assisted review pass, recording accepted and rejected suggestions
with reasons._

## What Information I Avoid Sharing Unnecessarily With AI Tools

- No secrets, credentials, tokens, or real customer data.
- No `.env` values; only `.env.example` placeholders are versioned.
- Share only the minimal code/context needed for the task.

## How I Would Reuse This Workflow in a Real Project

_TODO (Phase 7): reusable prompts, rules, and spec templates; persistent project
context checked into the repo._
