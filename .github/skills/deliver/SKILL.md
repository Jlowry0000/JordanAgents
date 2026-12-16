---
name: deliver
description: Kick off a coordinated delivery run — plan, route, gate, and report. Use when you want the delivery-lead workflow driven end to end.
disable-model-invocation: true
---

# Deliver

Run a coordinated delivery for the goal below as the **delivery-lead**. Load the
`delivery` skill.

1. Restate the goal; ask only if genuinely ambiguous.
2. Decompose into workstreams with owners, acceptance criteria, and dependencies.
3. Route each workstream to the right specialist and run independent workstreams
   in parallel.
4. Enforce the quality gates (security, QA, accessibility, docs, build).
5. Track the effort on the Notion task page.
6. Report a consolidated status with evidence, risks, and next actions.

Do not implement code yourself — delegate to the specialists.

**Goal / current changes:** start from the current git diff (`git --no-pager diff`),
plus the goal the user states.
