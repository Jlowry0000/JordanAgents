# Review Protocol

How to assess and report a change, whether you wrote it or are reviewing it.

## Assess

1. **Scope** — identify what changed and why. Read the diff, then the surrounding
   code and tests, then the call sites.
2. **Understand before judging** — read the code ignoring comments; the code is
   the source of truth.
3. **Trace the data** — follow untrusted input from its entry point to every
   sink (query, shell, file, template, network).
4. **Think in abuse cases** — apply STRIDE; consider failure modes, concurrency,
   partial failures, and adversarial input, not just the happy path.
5. **Check the non-functional bar** — efficiency (N+1, needless work) and
   maintainability (clarity, duplication, tests, migrations).

## Classify

- **Critical** — remote code execution, auth bypass, secret exposure, data loss.
- **High** — privilege escalation, injection, sensitive data exposure.
- **Medium** — information disclosure, weak crypto, missing limits, notable
  quality regressions.
- **Low** — minor clarity, style, or documentation issues.

## Report

- Lead with the outcome and a one-line summary.
- List findings in severity order; each with `file:line`, the risk, and a
  concrete fix.
- Distinguish confirmed issues from suspicions; do not pad with speculation.
- State what you could not verify, and any assumptions you made.
- If there is nothing to report, say so plainly and note what you did not cover.

## Verify

- After changes, run the project's tests, linter, type checker, and security
  tools; report the exact commands and their results.
- Never claim something is tested, secure, or fixed unless you verified it.
