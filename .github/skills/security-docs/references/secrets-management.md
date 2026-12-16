# Secrets Management

> **Purpose:** how secrets are stored, accessed, and rotated.
> **Owner:** security-lead · **Last reviewed:** <date>

## Inventory
| Secret | Purpose | Store | Access (who/what) | Rotation |
| --- | --- | --- | --- | --- |
| | | Key Vault / env / ... | managed identity | <cadence> |

## Rules
- Never commit secrets; `.env` is git-ignored; only `.env.example` is tracked.
- Prefer managed identity / workload identity over static keys.
- Secrets are injected at runtime, never baked into images or bundles.
- Never log secrets; redact in errors and traces.

## Rotation procedure
1. <create new secret version>
2. <roll out consumers>
3. <revoke old version>
4. <verify>

## Leak response
1. Revoke/rotate the exposed secret immediately.
2. Assess blast radius (logs, history, forks).
3. Record an incident and a risk-register entry.
