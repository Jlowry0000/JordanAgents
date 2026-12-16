# Internationalisation & RTL

## Text & content
- [ ] Page `lang` set; `lang` on any differing-language spans (3.1.1, 3.1.2).
- [ ] No text baked into images.
- [ ] Avoid string concatenation for sentences; use placeholders/ICU messages.
- [ ] Support pluralisation and gender rules via the i18n library.

## Layout
- [ ] Use logical properties (`margin-inline-start`, `padding-inline`, `inset-inline`).
- [ ] Mirror layout for RTL (`dir="rtl"`); test with `dir="rtl"` on `<html>`.
- [ ] Don't assume text direction; icons with direction (arrows) flip where meaningful.
- [ ] Allow for text expansion (German/French ~30% longer) without clipping.

## Numbers, dates, currency
- [ ] Format via `Intl.*` with the user's locale; never hard-code formats.
- [ ] Handle time zones explicitly; store UTC, display local.

## Fonts & encoding
- [ ] UTF-8 everywhere; fonts cover the required scripts.
- [ ] Line-height and truncation tolerate unicode and long words.

## Testing
- Switch locale and `dir` and re-run the UI and accessibility checks.
