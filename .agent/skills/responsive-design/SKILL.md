---
name: responsive-design
description: Builds intentional mobile, tablet, and desktop layouts using fluid sizing, breakpoints, grid/flex, and content-driven reflow; use whenever a web UI must adapt across screen sizes.
---

# Responsive Design

## Objective

Responsive design is a transformation of composition, not a smaller desktop. Translate design intent into resilient, fluid, and robust CSS architecture.

## Upstream design input

Follow the compositional art direction established by `01-UI-UX/Layout-Composition/responsive-art-direction` before writing media queries.

## Required process

1. Inspect existing layout and CSS architecture.
2. Identify fixed vs fluid dimensions.
3. Identify components that need reflow.
4. Define breakpoint behavior from content pressure rather than arbitrary device models.
5. Implement mobile-first where appropriate.
6. Test at multiple widths with real content.

## Baseline viewport checks

At minimum inspect around:

- 320px (compact mobile)
- 360px (standard compact)
- 390px / 430px (modern smartphones)
- 768px / 820px (tablets)
- 1024px / 1280px (laptops/compact desktop)
- 1440px+ (widescreen displays)

These are test verification points, not mandatory breakpoint values.

## Layout rules

Use:

- **Flexbox** for one-dimensional rows/columns and wrapping tag bars.
- **CSS Grid** for two-dimensional page shells, card grids, and dashboard layouts.
- `min()`, `max()`, `clamp()`, percentages, and intrinsic sizing (`min-content`, `max-content`, `fit-content`) for fluid scaling.
- **Container queries** (`@container`) when a component's layout depends on its container's width rather than the browser viewport.

Avoid:

- Dozens of arbitrary pixel breakpoints.
- Viewport-specific fragile hacks.
- Fixed heights (`height: 500px`) that cause content clipping when translated or wrapped.
- Absolute positioning for elements that should participate in normal document flow.
- Horizontal overflow caused by negative margins or unconstrained decorative elements.

## Component transformations

For every major component determine:

- **Structure:** Does multi-column become single-column?
- **Wrapping:** Do inline controls wrap naturally without breaking hit-targets?
- **Alignment:** Does text align center on mobile, left on desktop?
- **Density:** Do padding and gutters scale down proportionally?
- **Interaction:** Does desktop hover disclosure become a tap-to-reveal accordion?

Examples:

- Sidebar → Collapsed slide-out drawer or bottom navigation bar.
- Multi-column cards → Single column or intentional horizontal swipe list.
- Toolbar → Wrapped button groups or overflow dropdown.
- Data table → Intentionally scrollable container or card-based summary cards.

## Overflow gate (Mandatory)

Measure in the browser console across all narrow widths:

```js
document.documentElement.scrollWidth - document.documentElement.clientWidth
```

The difference **must be 0** at narrow widths. Any value greater than 0 represents horizontal overflow failure.

## Verification checklist

- [ ] Zero horizontal page overflow at 320px, 390px, and 768px.
- [ ] No clipped, truncated, or overlapping text.
- [ ] Touch targets remain at least 44x44px on mobile devices.
- [ ] Navigation remains fully operable across all viewports.
- [ ] Grids reflow gracefully without single-word awkward columns.
- [ ] Long content and user-generated text wrap safely (`overflow-wrap: break-word`).
- [ ] Desktop improvements did not regress mobile; mobile fixes did not break tablet layouts.
