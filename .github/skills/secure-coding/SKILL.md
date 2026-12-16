---
name: secure-coding
description: Checklists and a review protocol for making or reviewing code changes with security, efficiency, maintainability, and clarity in mind. Use at the start of any non-trivial code change or review.
---

# Secure Coding

Use this skill at the start of any non-trivial change or review. Work through the
relevant checklists below and follow the review protocol when reporting.

## Workflow

1. Read `references/review-protocol.md` for how to assess and report a change.
2. Apply `references/security-checklist.md` to every change — it is the top
   priority.
3. Apply `references/efficiency-checklist.md` and
   `references/maintainability-checklist.md` to code you write or touch.
4. Before finishing, confirm the definition of done:
   - the behaviour is correct and tested;
   - lint / type / security checks pass;
   - no secrets committed and no new high-severity findings;
   - relevant docs updated;
   - public-behaviour changes are stated explicitly.

## Principles

- **Security first.** Assume all input is hostile until validated at a trust
  boundary. Never introduce a vulnerability to save effort.
- **Simplest correct change.** The smallest diff that fully solves the problem
  beats a broad refactor.
- **Make the trade-off explicit.** When security, efficiency, or clarity pull in
  different directions, say so and choose deliberately.
