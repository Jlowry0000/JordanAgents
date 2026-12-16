# Database Test Checklist

- [ ] **Schema** matches the models/migrations (tables, columns, types, nullability).
- [ ] **Constraints** — PK, FK, unique, check, defaults enforced.
- [ ] **Migrations** apply forward **and** roll back cleanly; data preserved.
- [ ] **Indexes** exist for hot query paths; no unintended full scans.
- [ ] **Transactions** — atomicity on partial failure; correct rollback.
- [ ] **Isolation/concurrency** — lost updates, deadlocks, race conditions.
- [ ] **Integrity** — no orphans; cascades behave as intended.
- [ ] **Injection** — input cannot alter queries (parameterisation).
- [ ] **Data types/limits** — overflow, truncation, unicode, timezone handling.
- [ ] **Scale** — behaviour on large row counts (pagination, aggregation).
- [ ] **Backups/restore** — restorable; point-in-time where required.
- [ ] **Access control** — least-privilege DB user; no superuser in the app.

Capture: the query, the dataset, and the observed result.
