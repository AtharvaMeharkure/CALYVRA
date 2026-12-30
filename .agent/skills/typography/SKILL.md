---
name: typography
description: Selects and implements a readable, expressive type system for web interfaces; use when choosing fonts, type scales, line heights, hierarchy, or text layout.
---

# Typography

## Principles

Typography is a structural system, not decoration. Prioritize readability and hierarchy before aesthetic novelty.

## Workflow

1. Identify brand/context: technical, editorial, luxury, friendly, medical, educational, etc.
2. Select a primary UI/body family with strong legibility.
3. Select a display family only when it adds meaning.
4. Define roles rather than arbitrary sizes:
   - Display
   - H1
   - H2
   - H3
   - Body
   - Small/body-secondary
   - Label
   - Caption
5. Define weight mapping.
6. Define line-height by role.
7. Define measure/max-width for long-form content.

## Type pairing

Pair fonts only when the contrast has a clear purpose. Avoid pairings that differ by novelty but not by useful hierarchy.

## Practical rules

- Use stronger size/weight contrast for hierarchy than excessive color contrast.
- Keep paragraphs readable; do not allow extremely long lines on wide screens.
- Avoid overly tight line-height on body text.
- Keep button and label text optically centered.
- Test text with realistic lengths and localization-like expansion.
- Avoid tiny text merely to fit a dense layout; redesign the layout first.

## Implementation

Prefer the project's existing font system. If introducing a font:

- Check licensing/project policy.
- Load only required weights/styles.
- Ensure a robust fallback stack.
- Prevent avoidable layout shift where possible.

## Review checklist

- [ ] Heading hierarchy is obvious.
- [ ] Body text is comfortably readable.
- [ ] Text width is controlled.
- [ ] Labels are distinguishable from body text.
- [ ] Font weights are not overused.
- [ ] Realistic content does not break the layout.
- [ ] Font loading is handled intentionally.
