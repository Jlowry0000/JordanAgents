---
name: ui-review
description: Review the current UI change/page for UX and WCAG 2.1 AA accessibility. Use to audit a front-end change and produce an accessibility audit.
disable-model-invocation: true
---

# UI review

Review the current UI change (or the page/target the user names) for UX and
accessibility. Load the `frontend-accessibility` skill and follow it. Work as the
**ui-lead** agent.

1. Recon the affected components, templates, and styles.
2. Audit against WCAG 2.1 AA; verify in the browser (Lighthouse + axe + manual
   keyboard and screen-reader checks).
3. Record findings by WCAG criterion and severity, with `file:line` and a
   concrete fix.
4. Check responsive behaviour (down to 320px), states (empty/loading/error), and
   the performance budget.
5. Produce a UI/UX review + accessibility audit + issue log. Delegate non-UI
   fixes to the `senior-engineer` agent and UI/a11y tests to `qa-lead`.

**Target / current changes:** start from the current git diff (`git --no-pager diff`),
plus any target the user states.
