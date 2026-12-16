# Routing Matrix

| Workstream | Primary agent | Also |
| --- | --- | --- |
| Understand the codebase first | `explore` | — |
| Implement code / logic / backend / data / migrations | `senior-engineer` | — |
| Security review, threat model, risk acceptance | `security-lead` | `security-auditor` (deep audit), `security-reviewer` (independent verify) |
| Testing, QA, edge cases, regression | `qa-lead` | — |
| UI / UX / accessibility (WCAG 2.1 AA) | `ui-lead` | — |
| Narrative docs (ADRs, specs, runbooks, conformance) | `document-writer` | — |
| Architecture, diagrams (C4, ER, network) | `solution-architect` | — |
| Inline code documentation accuracy | `code-commenting` | — |
| Track work / status page | `delivery-lead` (Notion) | — |

## Escalation rules
- A security-class finding anywhere → `security-lead`.
- A UI/a11y change → `ui-lead`, verified by `qa-lead`.
- A logic fix → `senior-engineer`, then `qa-lead` and (if security-relevant)
  `security-lead`.
- Any structural change → `solution-architect` updates the docs.

## Sequencing
- Recon (`explore`) → Plan → Implement (`senior-engineer`) → Verify
  (`qa-lead`, `security-lead`, `ui-lead`) → Document (`document-writer`).
- Implement and Document can run in parallel once the interface is stable.
