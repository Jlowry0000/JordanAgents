# Handoff Contract

Every delegation to a specialist agent must include these fields.

```
Goal:            <the outcome, one sentence>
Scope:           <files/areas in scope; explicit non-goals>
Context:         <links, prior decisions, constraints>
Acceptance:      <how the result will be judged>
Evidence wanted: <tests run, commands, screenshots, file:line>
Return format:   <what changed | how verified | open risks | follow-ups>
```

## Reviewing the result
- Does it meet every acceptance criterion? If not, send a follow-up with the gap.
- Is the evidence sufficient and reproducible? If not, ask for it.
- Are there new risks? Route them (security → `security-lead`, etc.).

## Example

```
Goal: Make /api/refresh reject unauthenticated callers.
Scope: app/routers/refresh.py and its tests. Non-goal: changing the auth model.
Context: Auth is enforced via require_admin; see app/auth.py.
Acceptance: A non-admin request returns 403; an admin request succeeds.
Evidence: the new test names and their pass output.
Return: files changed, test command, result, any residual risk.
```
