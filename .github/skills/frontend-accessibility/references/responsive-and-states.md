# Responsive & States

## Responsive
- **Mobile-first**: design small, enhance up.
- Must reflow at **320px** with no horizontal scroll (WCAG 1.4.10).
- Fluid type/space; avoid fixed pixel widths on containers.
- Touch targets ≥ 24×24 CSS px (aim for 44×44).
- Test at: 320, 375, 768, 1024, 1440 widths.
- No orientation lock (1.3.4).

## Stability (avoid jank)
- Reserve space for images/embeds (set `width`/`height` or `aspect-ratio`) to
  prevent layout shift (CLS).
- Avoid inserting content above the current viewport unexpectedly.
- Prefer CSS transitions over JS animation; respect `prefers-reduced-motion`.

## Required states for every async view
| State | Requirement |
| --- | --- |
| Loading | skeleton/spinner + `aria-busy`; don't shift layout |
| Empty | explain why it's empty and the next action |
| Error | plain-language message + retry; `role="alert"` |
| Partial | show what loaded; indicate what failed |
| Success | clear confirmation; move focus appropriately |

## Forms
- Inline, specific validation; associate errors with fields (`aria-describedby`).
- Don't disable submit without explaining why.
- Preserve user input across validation errors.

## Progressive enhancement
- Core content and navigation work without JS where feasible.
- Degrade gracefully when data or a dependency is unavailable.
