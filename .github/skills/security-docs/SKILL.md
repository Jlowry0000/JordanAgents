---
name: security-docs
description: Templates and conventions for producing and maintaining the standard security documentation set (threat model, security architecture, risk register, incident response, compliance mapping, and more). Use when creating or updating security documentation.
---

# Security Docs

Use this skill whenever you must create, review, or update security
documentation. It defines the standard document set, gives a template for each,
and sets the conventions to follow.

## Workflow

1. Decide which documents the change affects (see the map below).
2. Read the matching template in `references/` and fill it from the **actual**
   code and architecture — never invent controls that do not exist.
3. Write the documents under `docs/security/` (or delegate to the
   `document-writer` subagent).
4. Keep the risk register and compliance mapping current on every review.
5. Cross-link documents and cite `file:line` or diagram names where relevant.

## Document map

| Document | Template | Update when |
| --- | --- | --- |
| Threat model | `references/threat-model.md` | New component, data flow, or trust boundary |
| Security architecture | `references/security-architecture.md` | Architecture or controls change |
| Secure coding standards | `references/secure-coding-standards.md` | Language/stack or conventions change |
| Risk register | `references/risk-register.md` | Any finding or risk acceptance |
| Supply-chain security | `references/supply-chain.md` | Dependency or build changes |
| Security test plan | `references/security-test-plan.md` | New test tooling or CI gates |
| Secrets management | `references/secrets-management.md` | Secret store or rotation changes |
| Logging & monitoring | `references/logging-monitoring.md` | New log sources or alerts |
| Incident response | `references/incident-response.md` | Process or contacts change |
| Data classification | `references/data-classification.md` | New data types or stores |
| Access control | `references/access-control.md` | Roles, identity, or authz changes |
| Compliance mapping | `references/compliance-mapping.md` | Control changes; each review |
| Secure SDLC | `references/secure-sdlc.md` | Process/gates change |
| Release checklist | `references/release-checklist.md` | Every release |
| OWASP ASVS map | `references/owasp-asvs-map.md` | Reference for mapping findings |

## Conventions

- **Location:** `docs/security/`.
- **Format:** Markdown; use tables for registers, callouts for warnings.
- **Accuracy first:** every control named must be verifiable in the code or IaC.
- **Traceability:** findings carry a CWE id and an OWASP ASVS/Top 10 reference.
- **Status:** documents carry a `Last reviewed` date and an owner.
- **No secrets:** never paste real secrets, tokens, or PII into docs.
