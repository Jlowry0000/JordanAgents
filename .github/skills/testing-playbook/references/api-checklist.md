# API Test Checklist

- [ ] **Contract** matches the documented/OpenAPI schema (fields, types, required).
- [ ] **Status codes** correct for success, validation error, not found, conflict, server error.
- [ ] **Headers** — content-type, caching, CORS, security headers.
- [ ] **AuthN** — missing/invalid/expired credentials are rejected.
- [ ] **AuthZ** — each role × each endpoint (positive + negative); no IDOR.
- [ ] **Validation** — missing, wrong type, too long, malformed, unexpected fields.
- [ ] **Pagination** — first/last page, out-of-range, page size limits, cursor stability.
- [ ] **Filtering/sorting** — unknown fields, injection attempts, stable order.
- [ ] **Rate limiting / quotas** — enforced and reported (429).
- [ ] **Idempotency** — repeated writes (PUT/DELETE) do not duplicate or corrupt.
- [ ] **Error shape** — consistent, no internal detail leaked.
- [ ] **Large payloads** — size limits enforced; no unbounded work.
- [ ] **Timeouts/retries** — upstream failure handled gracefully.
- [ ] **Schema drift** — responses stay within the contract after changes.

Capture: exact request (method, path, headers, body), response, and status.
