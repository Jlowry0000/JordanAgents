# Quality Gate Checklist

All gates must pass before the work is "done". If any fails, route the fix and
re-verify. Never bypass a gate.

## Security (security-lead)
- [ ] No unresolved Critical/High findings (or a recorded, approved risk acceptance).
- [ ] High/Critical fixes verified by `security-reviewer`.
- [ ] No secrets committed; dependencies free of known High/Critical CVEs.

## Quality / testing (qa-lead)
- [ ] Critical paths covered by tests.
- [ ] Every failure triaged (fixed or risk-accepted).
- [ ] Regression test added for each fixed defect.
- [ ] Build: tests and linters pass.

## Accessibility / UI (ui-lead)
- [ ] WCAG 2.1 AA for in-scope surfaces (keyboard, contrast, names/roles/values).
- [ ] Responsive down to 320px; no new layout shift.
- [ ] Performance budget met.

## Documentation
- [ ] Relevant docs updated (README, ADRs, security/ui/test docs).
- [ ] Code documentation accurate (`code-commenting`).

## Sign-off
- [ ] Each gate owner has reported pass/fail with evidence.
- [ ] delivery-lead has recorded the consolidated verdict.
