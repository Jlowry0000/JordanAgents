---
name: qa-run
description: Run the QA agent against the current change or a named target. Use to test a change end to end and produce a failure log.
disable-model-invocation: true
---

# QA run

Test the current change (or the target the user names). Load the
`testing-playbook` skill and follow it. Work as the **qa-lead** agent.

1. Recon the system under test; run the existing suite to establish a baseline.
2. Design cases — happy path, boundaries, negative, edge, concurrency, error
   handling, and permissions — for the affected surfaces (API / DB / UI).
3. Execute and capture exact commands, inputs, and outputs.
4. For UI surfaces, drive the browser and run the accessibility checks (WCAG 2.1 AA).
5. Report a test report + failure log + new edge-case register entries, each with
   reproducible steps. Delegate fixes to the `senior-engineer` agent and route
   security-class findings to `security-lead`.

**Target / current changes:** start from the current git diff (`git --no-pager diff`),
plus any target the user states.
