---
name: testing-playbook
description: Templates and checklists for test plans, test cases, bug reports, edge-case registers, and API/DB/UI/accessibility testing. Use when planning, running, or documenting tests and defects.
---

# Testing Playbook

Use this skill whenever you plan tests, execute them, or report results. It gives
the standard artifacts and the per-surface checklists.

## Workflow

1. Recon the system under test (`explore`, read code/tests/config/docs).
2. Write a **test plan** from `references/test-plan.md`.
3. Derive **test cases** using `references/test-case.md` and the per-surface
   checklists (`api`, `database`, `ui`, `accessibility`).
4. Run existing tests first to establish a baseline.
5. Execute new cases; capture exact commands and outputs.
6. Record defects in `references/bug-report.md` and new cases in
   `references/edge-case-register.md`.
7. Summarise in `references/test-report.md`.
8. Use `references/exploratory-testing.md` for session-based exploratory testing.

## Artifacts (write under `docs/testing/`)

| Artifact | Template |
| --- | --- |
| Test plan | `references/test-plan.md` |
| Test case | `references/test-case.md` |
| Test report | `references/test-report.md` |
| Bug report | `references/bug-report.md` |
| Edge-case register | `references/edge-case-register.md` |
| API checklist | `references/api-checklist.md` |
| Database checklist | `references/database-checklist.md` |
| UI checklist | `references/ui-checklist.md` |
| Accessibility checklist (WCAG 2.1 AA) | `references/accessibility-checklist.md` |
| Exploratory testing | `references/exploratory-testing.md` |

## Rules

- **Reproducible:** every finding has exact steps, input, and output.
- **Evidence first:** logs, responses, screenshots (browser), and commands.
- **Severity + confidence:** never overstate; mark unconfirmed items.
- **Regression:** every fixed defect gets a test that would have caught it.
- **Documentation:** update the artifacts above on every run.
