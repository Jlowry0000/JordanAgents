# Efficiency Checklist

Do not waste CPU, memory, network, or the reader's time. Optimise where it
matters; keep it simple everywhere else.

## Algorithms & data structures
- Pick the right structure (map vs list vs set) and know the complexity.
- Watch for accidental O(n²): nested loops over collections, repeated `in`
  checks on lists, rebuilding collections inside loops.

## Data access
- Avoid N+1 queries: batch, join, or prefetch.
- Select only the columns/rows you need; paginate large result sets.
- Ensure queries are indexed; beware full scans on hot paths.

## I/O & network
- Keep filesystem, database, and network calls out of hot loops.
- Reuse connections/clients; pool where appropriate.
- Set timeouts and retries with backoff; avoid unbounded concurrency.

## Compute & memory
- Do not allocate or copy large structures unnecessarily.
- Stream large payloads instead of loading them fully into memory.
- Cache only when it is correct and bounded; invalidate deliberately.

## Process
- Measure before optimising; do not add complexity without evidence.
- Prefer clarity until a real bottleneck is demonstrated.
- Note any performance trade-off you introduce.
