# UI Test Checklist

- [ ] **Functional flows** — primary user journeys complete end to end.
- [ ] **States** — loading, empty, error, partial, and success all handled.
- [ ] **Forms** — validation messages, required fields, submit/reset, double-submit.
- [ ] **Navigation** — links, back button, deep links, 404s.
- [ ] **Responsive** — small/large viewports; no overlap or clipping.
- [ ] **Cross-browser** — Chromium (+ others if in scope).
- [ ] **Console/network** — no uncaught errors; no failing requests (use the browser's
  console and network inspection).
- [ ] **Data display** — long text, unicode, empty values, large numbers.
- [ ] **Feedback** — success/error toasts, disabled states, progress.
- [ ] **Performance** — page load and interaction responsiveness (Lighthouse).
- [ ] **Accessibility** — run the accessibility checklist separately.

Capture: screenshots and console/network evidence for any issue.
