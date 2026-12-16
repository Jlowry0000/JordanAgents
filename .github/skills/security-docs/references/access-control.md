# Access Control & Identity

> **Purpose:** define who can do what, and how it is enforced.
> **Owner:** security-lead · **Last reviewed:** <date>

## Identities
| Identity type | Provider | Notes |
| --- | --- | --- |
| Human | Entra ID / SSO | MFA enforced |
| Service | managed identity | no static keys |

## Roles & permissions
| Role | Capabilities | Granted via |
| --- | --- | --- |
| Admin | | |
| Viewer | | |

## Enforcement
- Every entry point authenticates; every action authorizes.
- Default deny; least privilege; object-level checks (no IDOR).
- Privileged actions are audited.

## Access reviews
- <Cadence> review of role assignments and service principals.
- Offboarding removes access within <X>.

## Control mapping
| Requirement | Control | Evidence |
| --- | --- | --- |
| | | |
