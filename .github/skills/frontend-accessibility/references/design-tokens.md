# Design Tokens

Use tokens instead of hard-coded values so the UI is consistent and themeable.

## Token set
| Category | Examples |
| --- | --- |
| Colour | `--color-bg`, `--color-surface`, `--color-text`, `--color-muted`, `--color-accent`, `--color-danger`, `--color-success` |
| Typography | `--font-sans`, `--font-mono`, `--text-sm/base/lg`, `--leading-*`, `--weight-*` |
| Spacing | `--space-1..8` (4px scale) |
| Radius | `--radius-sm/md/lg/full` |
| Elevation | `--shadow-1..3` |
| Motion | `--duration-fast/base`, `--ease-standard` |
| Focus | `--focus-ring-color`, `--focus-ring-width` |
| Breakpoints | `--bp-sm/md/lg/xl` |

## Rules
- Define tokens once (CSS custom properties or the project's token system).
- Reference tokens in components; **no magic numbers or hex literals** in components.
- Ensure colour tokens meet contrast in **both** light and dark themes.
- Provide a dark theme by overriding the colour tokens only.
- Respect `prefers-reduced-motion` by shortening/removing motion tokens.

## Contrast guardrails
- `--color-text` on `--color-bg`/`--color-surface`: ≥ 4.5:1.
- Interactive borders/icons: ≥ 3:1.
- Focus ring: ≥ 3:1 against adjacent colours and clearly visible.

## Example
```css
:root {
  --color-bg: #ffffff;
  --color-text: #1a1a1a;      /* contrast on --color-bg: > 4.5:1 */
  --color-accent: #335075;
  --focus-ring-color: #0535d2;
  --space-3: 0.75rem;
  --radius-md: 4px;
}
@media (prefers-color-scheme: dark) {
  :root { --color-bg: #12181f; --color-text: #e6edf3; }
}
```
