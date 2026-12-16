# Supply-Chain Security

> **Purpose:** manage dependency and build risk.
> **Owner:** security-lead · **Last reviewed:** <date>

## Inventory
| Ecosystem | Manifest | Lockfile committed | SCA tool |
| --- | --- | --- | --- |
| Python | requirements.txt / pyproject | | pip-audit |
| Node | package.json | | npm audit |

## SBOM
<How the SBOM is generated and where it is stored.>

## CVE triage & patch SLA
| Severity | Target remediation |
| --- | --- |
| Critical | <e.g. 7 days> |
| High | <e.g. 30 days> |
| Medium | <e.g. 90 days> |
| Low | next cycle |

## Controls
- SCA runs in CI on every change; build fails on High/Critical (unfixed ignored only when justified).
- Dependencies pinned via lockfiles; updates via automated PRs.
- No new dependency without a maintained upstream and a licence check.

## Open dependency risks
| Package | Version | CVE | Severity | Status | Owner |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
