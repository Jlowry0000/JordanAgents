# ARIA Patterns

Prefer semantic HTML. Use ARIA only where no native element fits. These are the
common patterns (per WAI-ARIA Authoring Practices 1.2).

## Rules of thumb
- Use `<button>`, `<a>`, `<input>`, `<select>`, `<dialog>`, landmarks — before ARIA.
- **No ARIA is better than bad ARIA.** Don't add roles/attributes that lie.
- Every interactive control needs an accessible **name** (visible label preferred).
- Manage **focus** on open/close and on route changes.

## Common widgets

| Widget | Key requirements |
| --- | --- |
| Button | native `<button>`; `aria-pressed` if toggle; disabled via `disabled` |
| Link | native `<a href>`; don't use for actions |
| Dialog / modal | `role="dialog"` `aria-modal="true"`, labelled, focus trap, restore focus, Esc closes |
| Tabs | `role="tablist"`/`tab`/`tabpanel`, arrow-key nav, `aria-selected`, roving tabindex |
| Accordion | button with `aria-expanded` + `aria-controls` |
| Menu | `role="menu"`/`menuitem`, arrow keys, Esc, focus management |
| Combobox | `role="combobox"`, `aria-expanded`, `aria-controls`, listbox + `aria-activedescendant` |
| Listbox | `role="listbox"`/`option`, `aria-selected`, keyboard selection |
| Tooltip | shown on hover **and** focus, `aria-describedby`, dismissible |
| Alert / status | `role="alert"` / `role="status"` live region for announcements |
| Progress | `role="progressbar"` with `aria-valuenow/min/max` |
| Disclosure | button + `aria-expanded`, region toggled |

## Live regions
- `role="status"` (polite) for non-urgent updates; `role="alert"` (assertive) for errors.
- Render the region in the DOM before updating it.

## Forms
- `<label for>` associated with each control; group with `<fieldset><legend>`.
- `aria-describedby` for hints; `aria-invalid` + `role="alert"` for errors.
- Don't rely on placeholder text as the only label.
