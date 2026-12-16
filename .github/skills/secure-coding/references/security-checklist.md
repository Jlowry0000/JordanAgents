# Security Checklist

Apply to every change. Security is the highest priority: when in doubt, choose
the safer option and call out the trade-off.

## Input handling
- Validate and normalise all input at trust boundaries (request bodies, query
  params, headers, files, message payloads, CLI args, env).
- Prefer allowlists over denylists. Reject by default; fail closed.
- Enforce type, length, range, and format constraints.
- Cap request/upload sizes and set timeouts to bound resource use (DoS).

## Injection
- SQL/NoSQL: use parameterised queries or the ORM. Never concatenate input into
  queries. Watch `ORDER BY`/dynamic identifiers — allowlist them.
- Command: avoid the shell. If unavoidable, pass argument arrays, never a built
  string. Never pass input to `sh -c`.
- Template/render: rely on framework auto-escaping; never disable it for
  untrusted data.
- Path: reject `..`, absolute paths, and symlink escapes; resolve and confirm
  the path stays within an allowed root.
- LDAP/XML/expression languages: escape or parameterise.

## Authentication & authorization
- Authenticate every protected entry point; default deny.
- Authorize each action **and** each object (IDOR / broken object-level access).
- Do not rely on client-side checks; enforce server-side.
- Use established libraries for auth, sessions, and crypto; do not roll your own.
- Apply least privilege to service accounts, tokens, and DB roles.

## Secrets & sensitive data
- No secrets, keys, or tokens in source, logs, error messages, or client bundles.
- Read secrets from a secret manager or environment; never log them.
- Redact PII and sensitive fields in logs and responses.
- Use TLS for data in transit; rely on managed encryption at rest.

## Output & data exposure
- Encode output for its context (HTML, attribute, JS, URL, SQL).
- Do not leak stack traces, internal paths, versions, or config to clients in
  production.
- Set secure response headers (CSP, HSTS, `X-Content-Type-Options`, frame
  options) where the platform allows.

## Network & integrations
- SSRF: allowlist outbound hosts/schemes; block private, loopback, and link-local
  addresses; do not follow redirects blindly; cap response size.
- Validate TLS certificates; never disable verification.
- Deserialization: never unpickle or eval untrusted data; prefer safe formats.

## Dependencies & supply chain
- Keep dependencies current; prefer maintained libraries.
- Run the ecosystem audit tooling (`pip-audit`, `npm audit`, `trivy`, …).
- Flag known CVEs and transitive risk; do not add a dependency for trivial work.

## Verification
- Add tests for security-relevant behaviour (authz boundaries, input rejection).
- Run the project's SAST/DAST/audit tools and fix what they find.
- Never disable or bypass a security check to make a build pass.
