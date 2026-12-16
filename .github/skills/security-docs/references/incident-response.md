# Incident Response

> **Purpose:** how the team detects, responds to, and learns from security incidents.
> **Owner:** security-lead · **Last reviewed:** <date>

## Severity
| Level | Examples | Response time |
| --- | --- | --- |
| SEV1 | Active breach, data exfiltration | immediate |
| SEV2 | Exploitable vuln, credential leak | <same day> |
| SEV3 | Suspicious activity, policy breach | <next business day> |

## Phases
1. **Detect** — alert source, triage, initial severity.
2. **Contain** — isolate, revoke credentials, block.
3. **Eradicate** — remove the cause, patch, rotate.
4. **Recover** — restore service, verify integrity.
5. **Review** — post-incident write-up, actions, risk-register updates.

## Roles
| Role | Person | Responsibility |
| --- | --- | --- |
| Incident lead | | coordination, decisions |
| Comms | | internal/external messaging |
| Scribe | | timeline and evidence |

## Contacts
<Security team, management, legal/privacy, cloud provider support.>

## Evidence handling
- Preserve logs and artifacts; record a timeline; do not modify systems before capture.

## Post-incident
- Blameless review within <X> days; track actions to closure.
