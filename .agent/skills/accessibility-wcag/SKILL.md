---
name: accessibility-wcag
description: Applies practical web accessibility patterns aligned with WCAG 2.2 and semantic HTML; use when building, auditing, or fixing accessible UI components and interaction states.
---

# Accessibility Wcag

## Goal

Make the interface perceivable, operable, understandable, and robust. Treat accessibility as part of component design rather than a late audit.

## Core workflow

1. Start with semantic HTML.
2. Ensure keyboard operability.
3. Ensure visible focus.
4. Use correct labels and accessible names.
5. Manage dynamic state changes.
6. Check contrast and non-color cues.
7. Check motion sensitivity.
8. Test with realistic content.

## Semantic structure

Use native controls whenever possible:

- `<button>` for actions.
- `<a>` for navigation.
- `<input>`, `<select>`, `<textarea>` for form controls.
- Real headings in document order.
- Lists for lists.
- Tables for tabular data.

Do not recreate native controls with clickable `<div>` elements unless there is a compelling reason and the interaction semantics are fully reproduced.

## Keyboard

Every interactive operation must be reachable and usable with keyboard input. Verify:

- Tab order is logical.
- Focus is visible.
- Escape closes dismissible overlays where appropriate.
- Enter/Space behavior matches the control type.
- Focus is not trapped accidentally.

## Accessible names

Every interactive element needs an understandable accessible name. Icon-only controls require an accessible label. Decorative images should not create noisy accessible output.

## Forms

- Associate labels with inputs.
- Provide useful instructions.
- Expose required state appropriately.
- Place error messages near the affected control.
- Preserve entered data when validation fails where possible.
- Do not encode validity only through red/green color.

## Dialogs and overlays

A modal-like dialog should:

- Have a clear accessible name.
- Manage focus intentionally.
- Prevent accidental interaction with obscured content.
- Provide a reliable close mechanism.
- Restore focus appropriately when closed.

## Motion

Do not make essential information depend on animation. Respect reduced-motion preferences for nonessential transitions and effects.

## Verification checklist

- [ ] Semantic HTML used.
- [ ] Keyboard path works.
- [ ] Focus is visible.
- [ ] Labels and accessible names are present.
- [ ] Errors are announced/associated appropriately.
- [ ] Color is not the only status signal.
- [ ] Important content remains usable at increased text size/zoom.
- [ ] Reduced motion is respected where relevant.
