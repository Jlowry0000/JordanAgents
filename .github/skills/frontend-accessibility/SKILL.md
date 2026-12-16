---
name: frontend-accessibility
description: WCAG 2.1 AA checklists, ARIA patterns, UX heuristics, design-token guidance, and audit/ACR templates for building and reviewing accessible frontends. Use when building or auditing front-end UI and accessibility.
---

# Frontend Accessibility

Use this skill whenever you build, review, or audit a user interface. It provides
the WCAG 2.1 AA checklist, ARIA patterns, UX heuristics, and the templates for
audits and conformance statements.

## Workflow

1. Recon the UI (`explore`, read components/templates/styles).
2. Audit against `references/wcag-2.1-aa-checklist.md`, driving the browser
   (snapshots, screenshots, console/network, Lighthouse).
3. Record findings in `references/accessibility-audit.md` by criterion + severity.
4. Implement fixes; follow `references/aria-patterns.md` and
   `references/component-checklist.md`.
5. Check UX with `references/ux-heuristics.md` and
   `references/responsive-and-states.md`.
6. Use `references/design-tokens.md` for themeable, consistent styling.
7. Confirm performance with `references/performance-budget.md`.
8. Check internationalisation with `references/i18n-rtl.md`.
9. Produce the conformance statement from `references/acr-statement.md`.

## References

| Reference | Use |
| --- | --- |
| `wcag-2.1-aa-checklist.md` | The conformance checklist (primary) |
| `aria-patterns.md` | Correct ARIA for common widgets |
| `component-checklist.md` | Per-component quality bar |
| `ux-heuristics.md` | UX review heuristics |
| `responsive-and-states.md` | Responsive + empty/loading/error states |
| `design-tokens.md` | Tokens, theming, dark mode |
| `i18n-rtl.md` | Internationalisation and RTL |
| `performance-budget.md` | Core Web Vitals budgets |
| `accessibility-audit.md` | Audit report template |
| `acr-statement.md` | Accessibility Conformance Report template |

## Rules

- **Semantic HTML first**; ARIA only to fill genuine gaps.
- **Verify in the browser**, not just by reading code.
- **Cite the WCAG criterion** for every finding.
- **Accessibility is part of done** — never deferred.
