# Secure Coding Standards

> **Purpose:** the rules developers must follow; the basis for review.
> **Owner:** security-lead · **Last reviewed:** <date>

## Input handling
- Validate and normalize at trust boundaries; reject by default.
- Allowlist over denylist; enforce type, length, range, format.
- Cap sizes and set timeouts (DoS).

## Injection
- Parameterized queries / ORM only; allowlist dynamic identifiers.
- No shell string building; pass argument arrays.
- Rely on framework auto-escaping; never disable it for untrusted data.
- Resolve and constrain file paths; reject traversal.

## Authentication & authorization
- Authenticate every protected entry point; default deny.
- Authorize each action **and** object (no IDOR).
- Use vetted libraries; never roll your own crypto or session handling.

## Secrets & data
- No secrets in code, logs, errors, or bundles.
- Redact PII/sensitive fields in logs.
- TLS everywhere; encrypt sensitive data at rest.

## Output & errors
- Encode for context (HTML/JS/URL/SQL).
- No stack traces or internal detail to clients in production.

## Dependencies
- Prefer maintained libraries; keep current; run SCA in CI.

## Documentation
- Security-relevant logic carries a why-comment or docstring.
- Public functions/types are documented.
