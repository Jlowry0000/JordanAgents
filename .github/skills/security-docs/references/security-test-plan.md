# Security Test Plan

> **Purpose:** how security is verified automatically and manually.
> **Owner:** security-lead · **Last reviewed:** <date>

## Tooling
| Layer | Tool | Runs | Gate |
| --- | --- | --- | --- |
| SAST | bandit / semgrep | CI | fail on High |
| SCA | pip-audit / npm audit | CI | fail on High/Critical |
| Secrets | gitleaks | CI + pre-commit | fail on any |
| Container | trivy | CI (image) | fail on High/Critical |
| DAST | <tool> | <cadence> | manual triage |

## Test coverage expectations
- Authorization boundaries: each role × each protected action (positive + negative).
- Input validation: malformed/oversized/hostile input is rejected.
- Auth flows: session/token expiry, replay, tampering.
- Error handling: no sensitive data leaked in errors.

## Security regression tests
| Control | Test | Location |
| --- | --- | --- |
| | | |

## Manual review triggers
- Any change to authn/authz, crypto, secret handling, or external I/O.
- New dependency or new external endpoint.
