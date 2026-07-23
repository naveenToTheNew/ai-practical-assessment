# Cursor Rules / Instructions

Standards enforced through the AI tool for this project.

## Engineering

- Build Core first; do not implement Stretch features unless explicitly asked.
- Prefer the smallest change that satisfies the spec; avoid unrelated refactors.
- Follow existing conventions (naming, folder structure, formatting, error handling).
- Do not add dependencies unless necessary; justify, prefer well-maintained libs,
  pin versions, update lockfiles.

## Status state machine (critical)

- Transitions are enforced on the **backend**. Only allow:
  - Open -> In Progress | Cancelled
  - In Progress -> Resolved | Cancelled
  - Resolved -> Closed
- Reject any other transition with a 4xx and a clear message; the UI must surface it.

## Validation & errors

- Validate required fields and enum values (status, priority) on the backend.
- Return consistent, meaningful error responses; never crash on bad input.

## Security

- No secrets, credentials, or real data in the repo, code, tests, logs, or docs.
- Only `.env.example` placeholders are versioned; real `.env` is git-ignored.
- No eval/unsafe deserialization, no disabled TLS, no permissive CORS, no auth bypass.

## Testing

- The state-machine integration tests are mandatory: valid transitions succeed,
  invalid transitions are rejected.
- Any behavior change should add/update tests.

## Traceability

- Keep `spec.md` and `tasks.md` current; implementation should trace back to them.
- Record notable AI interactions under `ai-prompts/`.
