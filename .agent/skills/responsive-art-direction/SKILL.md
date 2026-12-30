---
name: responsive-art-direction
description: Designs responsive interfaces as intentional compositions across phone, tablet, laptop, and large desktop rather than simply applying breakpoint utilities; use when planning layout reflow, visual hierarchy changes, content priority, and multi-device art direction.
---

# Responsive Art Direction

## Mission

A responsive interface is a family of compositions, not one desktop layout squeezed smaller.

## Before coding

Define behavior across distinct device classes:

- **Phone (320px–430px):** Single-column priority, accessible bottom-sheet or collapsed drawer navigation, touch-friendly 44px+ hit targets.
- **Tablet (768px–834px):** Two-column reflow, side-by-side card pairs, collapsible sidebars.
- **Laptop (1024px–1280px):** Standard full navigation, primary content with secondary sidebars.
- **Large Desktop (1440px+):** Constrained max-width containers, balanced negative space, elevated density.

For each layout tier, determine:

- Navigation model (persistent header vs bottom bar vs hamburger drawer)
- Content order (ensure the primary user task remains top-of-fold)
- Grid structure (columns and gutters)
- Image cropping and aspect ratios
- Typography scale and line-heights
- Density and padding rhythm
- Sticky / fixed element placement
- Table vs card representation

## Transformation types

Apply intentional transformations:

- **Stack:** Multi-column rows reflow vertically based on reading order.
- **Reorder:** Bring vital action buttons ahead of secondary descriptions on mobile.
- **Collapse:** Secondary panels become accordions or modal drawers.
- **Replace:** Wide data tables become structured summary cards on narrow screens.
- **Scroll:** Keep tabular or dense metric comparisons in an intentional horizontally scrollable wrapper with fade cues.
- **Simplify:** Trim secondary metadata while keeping core values legible.

Never hide primary functionality merely to make a mobile layout look cleaner.

## Mobile rules

- Preserve primary task visibility at all widths.
- Keep primary interactive controls within the thumb zone.
- Zero horizontal document overflow (`scrollWidth === clientWidth`).
- Never rely on hover states for critical actions or information disclosure.
- Use dynamic viewport units (`100dvh` instead of `100vh`) for full-height mobile surfaces.

## Handoff to frontend engineering

Once the compositional rules and layout transformations are established, hand off to `02-FRONTEND/Responsive-Design/responsive-design` for implementation using CSS Grid, Flexbox, container queries, and fluid sizing (`min()`, `max()`, `clamp()`).

## Verification

Test the actual rendered UI at 320px, 390px, 768px, 1024px, and 1440px. Inspect long labels, form inputs with active virtual keyboard, and modal overlays.
