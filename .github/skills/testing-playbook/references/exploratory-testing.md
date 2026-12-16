# Exploratory Testing

Use session-based exploratory testing to find defects that scripted tests miss.

## Charters
Time-boxed (e.g. 60–90 min) missions, one per session:

- **Charter:** Explore <area> with <resources> to discover <information>.
- Example: *Explore the checkout API with malformed and concurrent requests to
  discover consistency and error-handling defects.*

## Heuristics

- **Boundaries:** 0, 1, many, max, max+1, negative.
- **CRUD:** create/read/update/delete, then re-read for consistency.
- **Interruption:** kill/refresh/retry mid-operation.
- **Sequences:** repeat, reorder, interleave actions.
- **State:** navigate away and back; resume; re-submit.
- **Input:** empty, huge, unicode, control chars, injection strings.
- **Concurrency:** two clients acting at once.
- **Devil's advocate:** what if the upstream returns 500/slow/partial?

## Capture

- Notes of what was tried and observed (with timestamps).
- Anything surprising → a bug report.
- New edge cases → the edge-case register.
- Coverage gaps → back into the test plan.

## Session log

| Time | Action | Observation |
| --- | --- | --- |
| | | |
