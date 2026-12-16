# Secure SDLC

> **Purpose:** the process and gates that keep security in the lifecycle.
> **Owner:** security-lead · **Last reviewed:** <date>

## Phases & security activities
| Phase | Activity | Gate |
| --- | --- | --- |
| Requirements | security requirements, data classification | sign-off |
| Design | threat model, security architecture | security-lead review |
| Build | secure coding standards, SAST/SCA/secrets scanning | CI green |
| Test | security test plan, authz/negative tests | coverage met |
| Release | release checklist, risk register updated | security-lead sign-off |
| Operate | monitoring/alerts, patch SLA | alerting live |
| Decommission | data disposal, access revocation | checklist |

## CI gates
- SAST (bandit/semgrep) — fail on High.
- SCA (pip-audit/npm audit) — fail on High/Critical.
- Secrets scan (gitleaks) — fail on any.
- Container scan (trivy) — fail on High/Critical.
- Tests — must pass.

## Roles
| Role | Responsibility |
| --- | --- |
| Developer | follows standards, adds tests, fixes findings |
| security-lead | reviews, gates, owns risk register & docs |
| security-reviewer | independent verification |

## Exceptions
- Any exception to a gate needs a recorded risk acceptance (see risk-register.md).
