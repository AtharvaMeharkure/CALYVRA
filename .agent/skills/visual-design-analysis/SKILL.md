---
name: visual-design-analysis
description: Analyzes screenshots, reference designs, existing interfaces, and visual requirements into measurable implementation decisions; use before recreating, auditing, or refining a UI.
---

# Visual Design Analysis

## Purpose

Convert visual evidence into a structured implementation plan. Do not guess at isolated CSS values without first understanding the full composition.

## Required analysis order

1. Canvas and viewport assumptions.
2. Outer page structure.
3. Major regions.
4. Container widths and alignment axes.
5. Typography hierarchy.
6. Color and surfaces.
7. Spacing rhythm.
8. Borders, radii, shadows, blur.
9. Imagery and iconography.
10. Interactive states implied by the design.
11. Responsive transformations.

## Screenshot analysis protocol

### A. Establish the coordinate system

Identify:

- Viewport dimensions if known.
- Main content max width.
- Left/right gutters.
- Global header height.
- Section boundaries.
- Repeated alignment axes.

Prefer relative relationships over one-off pixel values.

### B. Decompose regions

Describe the screen as nested regions, for example:

`Page → Header → Hero → Content Grid → Feature Card → Card Content`

Do not jump directly from screenshot to component names. First understand the visual grammar.

### C. Measure relationships

Look for repeated:

- Horizontal paddings.
- Vertical gaps.
- Card radii.
- Border thicknesses.
- Heading sizes.
- Text line heights.
- Icon sizes.

Infer a small token system when repetition exists.

### D. Typography

Determine:

- Display vs heading vs body roles.
- Weight hierarchy.
- Width constraints.
- Line-height density.
- Letter-spacing where visibly deliberate.

Do not compensate for a wrong font by randomly changing sizes.

### E. Color

Separate semantic roles:

- Background.
- Surface.
- Elevated surface.
- Primary text.
- Secondary text.
- Border/divider.
- Brand/accent.
- Success/warning/error.

Avoid sampling many near-identical colors. Normalize into a deliberate palette.

### F. Depth and effects

Use the smallest effect stack that reproduces the visual intent. For a card, distinguish whether depth comes from border, shadow, background contrast, blur, or all four.

### G. Responsive inference

Do not assume the screenshot is a desktop screenshot with everything scaled down. Infer what must happen when width decreases:

- Which items wrap?
- Which groups stack?
- Which elements disappear or collapse?
- Which dimensions become fluid?
- Which text widths tighten?

## Before implementation

Produce an internal implementation brief containing:

- Visual direction.
- Layout grid.
- Token candidates.
- Component hierarchy.
- Responsive strategy.
- Risk areas.

## Anti-patterns

- Pixel-copying every measurement without extracting patterns.
- Using absolute positioning for ordinary layout.
- Treating a screenshot as proof of behavior it does not show.
- Changing typography and spacing independently until something "looks close".
- Replacing real components with screenshot-shaped empty boxes.

## Acceptance

The implemented result should reproduce the same hierarchy, alignment, density, and visual relationships—not merely the same list of words and boxes.
