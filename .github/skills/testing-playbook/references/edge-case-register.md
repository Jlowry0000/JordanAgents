# Edge-Case Register

Track edge cases discovered during testing — both ones that fail and ones that
pass but were previously unconsidered.

| ID | Area | Edge case | Input / condition | Result | Covered by test | Status |
| --- | --- | --- | --- | --- | --- | --- |
| EC-001 | | empty list | `[]` | | yes/no | pass/fail/open |
| EC-002 | | max length + 1 | | | | |
| EC-003 | | concurrent writes | | | | |
| EC-004 | | clock skew / timezone | | | | |
| EC-005 | | unicode / RTL text | | | | |

## Categories to probe
- Boundaries (0, 1, max, max+1, negative, huge)
- Empty / null / missing / duplicate
- Ordering, repetition, idempotency
- Concurrency and race conditions
- Timeouts, retries, partial failure
- Encoding (unicode, emoji, control chars)
- State transitions and re-entry
- Permissions and ownership boundaries
- Locale, timezone, currency, date formats

## Rules
- Every failed edge case becomes a bug report and a regression test.
- Every passing edge case gets a test so it stays covered.
