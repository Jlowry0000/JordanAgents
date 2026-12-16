---
name: delivery
description: Orchestration templates — routing matrix, workstream plan, handoff contract, quality-gate checklist, status report, and Notion task schema for coordinating the specialist agents. Use when planning, routing, or gating multi-step work across the specialist agents.
---

# Delivery

Use this skill when coordinating multi-step work across the specialist agents.
It provides the routing matrix, the handoff contract, the quality-gate checklist,
and the tracking/reporting templates.

## Workflow

1. **Intake** — restate the goal; ask only if genuinely ambiguous.
2. **Plan** — fill in `references/workstream-plan.md` (objectives, owners,
   acceptance criteria, dependencies).
3. **Route** — use `references/routing-matrix.md` to pick the right agent.
4. **Delegate** — send each workstream using `references/handoff-contract.md`.
5. **Parallelize** independent workstreams; serialize only on real dependencies.
6. **Gate** — verify against `references/gate-checklist.md`; fix and re-verify.
7. **Track** — update the Notion page using `references/notion-task-schema.md`.
8. **Report** — summarise with `references/status-report.md`.

## References

| Reference | Use |
| --- | --- |
| `routing-matrix.md` | Which agent does what |
| `workstream-plan.md` | Decomposition template |
| `handoff-contract.md` | What every delegation must include |
| `gate-checklist.md` | Definition of done / quality gates |
| `status-report.md` | Consolidated report template |
| `notion-task-schema.md` | Structure of the tracking page |

## Rules

- Coordinate; do not implement. Delegate all code changes.
- Run independent workstreams in parallel.
- Never declare success with an open gate.
- Keep the Notion page current so the effort survives across sessions.
