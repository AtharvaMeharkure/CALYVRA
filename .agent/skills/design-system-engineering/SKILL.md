---
name: design-system-engineering
description: Creates and maintains reusable UI tokens, primitives, components, and usage rules; use when starting a product UI system or consolidating inconsistent screens.
---

# Design System Engineering

## Objective

Build a small design language that makes future screens consistent by default.

## Layers

### 1. Foundations

Define tokens for:

- Colors by semantic role.
- Typography sizes/weights/line heights.
- Spacing.
- Radius.
- Borders.
- Shadows/elevation.
- Motion duration/easing when applicable.
- Breakpoints or container rules when the stack supports them.

### 2. Primitives

Build stable primitives:

- Button.
- Link.
- Text.
- Input.
- Label.
- IconButton.
- Card/surface.
- Divider.
- Badge.
- Tooltip.
- Dialog/Sheet.

### 3. Patterns

Combine primitives into patterns:

- Search/filter toolbar.
- Form section.
- Data table.
- Empty state.
- KPI card.
- Navigation shell.
- Confirmation dialog.

### 4. Templates

Define page-level compositions only after lower layers are stable.

## Token rules

- Use semantic names rather than raw visual names when possible.
- Avoid introducing a new spacing value for every component.
- Avoid component-specific colors when an existing semantic token works.
- Do not expose every possible design variable; expose the variables the product actually needs.

## Component rules

A component is justified when at least one of these is true:

- It is reused.
- It encapsulates complex interaction.
- It represents a product-wide pattern.
- It isolates accessibility behavior.

Do not componentize every `<div>`.

## Variant rules

Variants should represent meaningful behavioral or semantic differences, not personal preference.

Prefer:

- `variant="primary|secondary|destructive|ghost"`
- `size="sm|md|lg"`

over dozens of boolean props that can create invalid combinations.

## Consistency audit

When a UI is inconsistent, compare:

- Button height.
- Text weight.
- Radius.
- Input padding.
- Card border/elevation.
- Section spacing.
- Icon sizing.

Fix the shared primitive first when the inconsistency is systemic.

## Acceptance

- A new page can be built mostly from existing primitives.
- Similar concepts look and behave similarly.
- Variants are constrained.
- Tokens are reused.
- Accessibility behavior is centralized where possible.
