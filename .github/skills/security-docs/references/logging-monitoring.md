# Logging, Monitoring & Audit

> **Purpose:** what is recorded, where, and what raises an alert.
> **Owner:** security-lead · **Last reviewed:** <date>

## What we log
| Event | Fields | Retention | Notes |
| --- | --- | --- | --- |
| Auth success/failure | | | no credentials |
| Authorization denial | | | |
| Admin/privileged action | | | |
| Data access (sensitive) | | | |

## What we never log
- Secrets, tokens, passwords, full request bodies, PII, card data.

## Sinks
<Where logs go (e.g. Log Analytics), and access control on them.>

## Alerts
| Alert | Condition | Severity | Action |
| --- | --- | --- | --- |
| Auth failure spike | | | |
| Privileged action | | | |
| Error rate spike | | | |

## Audit trail
- Security-relevant actions are attributable (actor, action, target, time).
- Audit records are append-only and protected from tampering.
