---
name: color-theory
description: Builds purposeful, accessible semantic color systems for product interfaces; use when choosing palettes, brand accents, themes, states, and dark mode.
---

# Color Theory

## Purpose

Use color to communicate hierarchy, grouping, status, identity, and interaction. Do not choose colors independently for each component.

## Palette construction

Build semantic roles:

- `background`
- `surface`
- `surface-elevated`
- `text-primary`
- `text-secondary`
- `text-muted`
- `border`
- `brand`
- `brand-contrast`
- `link`
- `success`
- `warning`
- `error`
- `info`

Add shades/tones only when required by the hierarchy or states.

## Contrast

Check text and important interactive elements for sufficient contrast. Treat contrast as an engineering requirement, not a final decoration pass.

## Accent discipline

A strong accent should have a job. Use it to emphasize primary actions, selected states, key product identity, or meaningful data—not to color everything.

## Dark mode

Do not simply invert colors. Rebuild the surface hierarchy:

- Background should separate from surfaces.
- Text should maintain hierarchy without becoming harsh.
- Borders may become subtler.
- Shadows may need reduction or replacement by tonal contrast.

## State colors

Success, warning, error, and info should remain distinguishable without relying only on hue. Pair with iconography, text, shape, or other cues.

## Anti-patterns

- Rainbow palettes for ordinary dashboards.
- Multiple competing brand colors.
- Red/green-only status signaling.
- Low-contrast muted text.
- Dark mode implemented by `filter: invert()` or blind color inversion.

## Acceptance

- Semantic roles are explicit.
- Palette is small enough to be coherent.
- Focus and interaction states remain visible.
- Status is not communicated by color alone.
- Theme variants preserve hierarchy.
