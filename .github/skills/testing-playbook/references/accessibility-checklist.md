# Accessibility Checklist — WCAG 2.1 Level AA

Run with the browser's Lighthouse audit **and** manual checks. Record each issue
with the WCAG success criterion.

## Perceivable
- [ ] **1.1.1** Images have text alternatives (`alt`); decorative images ignored.
- [ ] **1.3.1** Semantic structure: headings, landmarks, lists, tables.
- [ ] **1.3.5** Input purpose is programmatically determinable (`autocomplete`).
- [ ] **1.4.1** Colour is not the only means of conveying information.
- [ ] **1.4.3** Text contrast ≥ 4.5:1 (≥ 3:1 for large text).
- [ ] **1.4.4** Text resizes to 200% without loss of content.
- [ ] **1.4.10** Content reflows at 320px width without horizontal scroll.
- [ ] **1.4.11** Non-text contrast ≥ 3:1 (UI components, graphics).
- [ ] **1.4.12** Text spacing adjustable without loss.

## Operable
- [ ] **2.1.1** All functionality available via keyboard.
- [ ] **2.1.2** No keyboard trap; focus can move away.
- [ ] **2.2.1** Timing adjustable / can be extended.
- [ ] **2.3.1** No content that flashes more than three times per second.
- [ ] **2.4.1** Skip mechanism / bypass blocks.
- [ ] **2.4.2** Page has a descriptive title.
- [ ] **2.4.3** Logical focus order.
- [ ] **2.4.4** Link purpose clear from text/context.
- [ ] **2.4.6** Headings and labels are descriptive.
- [ ] **2.4.7** Visible focus indicator.
- [ ] **2.5.1** (2.1) Pointer gestures have single-pointer alternatives.
- [ ] **2.5.4** (2.1) Motion actuation has alternatives.

## Understandable
- [ ] **3.1.1** Page language set (`lang`).
- [ ] **3.2.3** Consistent navigation.
- [ ] **3.2.4** Consistent identification of components.
- [ ] **3.3.1** Errors identified in text.
- [ ] **3.3.2** Labels or instructions provided.
- [ ] **3.3.3** Error suggestions provided where possible.
- [ ] **3.3.4** Error prevention for important submissions (confirm/review/undo).

## Robust
- [ ] **4.1.1** Valid markup; no duplicate ids.
- [ ] **4.1.2** Name, role, value exposed for custom components (ARIA correct).
- [ ] **4.1.3** Status messages announced (live regions).

## Evidence
For each issue: page/URL, element, WCAG criterion, severity, and screenshot.
