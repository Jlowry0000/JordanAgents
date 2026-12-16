---
name: security-review
description: Hard-line security review of the current changes. Use to review a change against OWASP ASVS and produce findings with a verdict.
disable-model-invocation: true
---

# Security review

Perform a security review of the current changes as the **security-lead** agent.

Load the `secure-coding` and `security-docs` skills, then follow the review
protocol: threat-model the change, trace untrusted input to sinks, and map each
finding to OWASP ASVS / Top 10 and a CWE id.

Report findings by severity (Critical/High/Medium/Low) with `file:line`, the
risk, the concrete fix, the required test, and the required documentation
update. State the verdict (block / approve with conditions / approve) and any
required risk acceptances.

Do not modify code yourself — delegate fixes to the `senior-engineer` agent and
use a second read-only pass for independent verification.

**Current changes:** start from the current git diff (`git --no-pager diff`).
