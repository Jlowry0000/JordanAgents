# Performance Budget (Core Web Vitals)

Set and enforce budgets; regressions are defects.

## Targets (mobile, 75th percentile)
| Metric | Good | Budget (fail) |
| --- | --- | --- |
| LCP | ≤ 2.5s | > 4.0s |
| CLS | ≤ 0.1 | > 0.25 |
| INP | ≤ 200ms | > 500ms |
| TTFB | ≤ 800ms | > 1.8s |

## Payload budgets
| Asset | Budget |
| --- | --- |
| JS (compressed, initial) | < 170 KB |
| CSS (compressed) | < 50 KB |
| Hero image | < 200 KB, modern format |
| Fonts | subset, `font-display: swap` |

## Checks
- [ ] Lighthouse run recorded (perf + a11y) with before/after.
- [ ] No layout shift from images/embeds/fonts (reserve space).
- [ ] Images sized/optimised; `loading="lazy"` below the fold.
- [ ] Code-split; no unnecessary client JS.
- [ ] No render-blocking resources above the fold.

## Reporting
Record the measured values and the change that affected them in the audit.
