# Component Checklist

Apply to every component you build or review.

## Semantics & structure
- [ ] Correct native element for the job; ARIA only when necessary.
- [ ] Accessible name present and matches visible label (2.5.3).
- [ ] Heading hierarchy is logical and not skipped for styling.
- [ ] Landmarks used (`header`, `nav`, `main`, `footer`).

## Interaction
- [ ] Fully keyboard operable; logical focus order; no traps (2.1.1, 2.1.2, 2.4.3).
- [ ] Visible focus indicator (2.4.7).
- [ ] States exposed: disabled, loading, error, selected, expanded.
- [ ] No reliance on hover only; works on touch.

## Visual
- [ ] Text contrast ≥ 4.5:1; UI contrast ≥ 3:1 (1.4.3, 1.4.11).
- [ ] Not colour-only (1.4.1); works in light and dark themes.
- [ ] Reflows at 320px; text scales to 200% (1.4.4, 1.4.10).
- [ ] Respects `prefers-reduced-motion`.

## States & content
- [ ] Empty, loading, error, and partial states designed.
- [ ] Long/unicode/overflow text handled gracefully.
- [ ] Errors identified in text with suggestions (3.3.1, 3.3.3).

## Code quality
- [ ] Tokens used instead of hard-coded values.
- [ ] Component documented (props, states, a11y notes).
- [ ] Covered by a test (incl. keyboard interaction).
