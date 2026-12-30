---
name: screenshot-to-production-ui
description: Recreates a supplied UI reference as production-quality web UI while preserving hierarchy, visual identity, responsive behavior, and existing project architecture; use for screenshot-to-code and visual matching tasks.
---

# Screenshot To Production Ui

## Mission

Translate visual reference into maintainable UI—not a screenshot-shaped imitation. The goal is visual fidelity plus correct behavior.

## Hard rule

When a user supplies a screenshot/reference for an existing page, do not redesign the visual language unless explicitly requested. Preserve content hierarchy, component relationships, tone, and recognizable composition.

## Phase 1 — Inspect the project

Before editing:

- Identify framework and version from package files.
- Identify styling system.
- Find existing layout/components.
- Locate assets and fonts.
- Find relevant route/page.
- Check whether a design system already exists.

Do not replace project architecture just to reproduce a screenshot.

## Phase 2 — Analyze the reference

Extract:

- Page shell.
- Major columns/rows.
- Container width/gutters.
- Typography hierarchy.
- Color roles.
- Card/surface treatment.
- Image proportions/crops.
- Icon style.
- Repeated spacing/radii.
- Primary CTA.
- Likely responsive changes.

## Phase 3 — Map reference to components

Create a component plan that follows visible conceptual regions, e.g.:

`PageShell → Header → Hero → FeatureGrid → FeatureCard`

Do not create a component for every visual fragment.

## Phase 4 — Implement structure first

Build:

1. Page shell.
2. Main grid/layout.
3. Content widths.
4. Typography hierarchy.
5. Surfaces.
6. Assets.
7. Interaction states.
8. Motion.

Validate after each structural milestone.

## Phase 5 — Fidelity pass

Compare the implementation to the reference for:

- Alignment.
- Spacing.
- Relative sizing.
- Type scale.
- Color.
- Radius.
- Border/shadow.
- Image crop.
- Icon scale.
- Density.

Do not chase microscopic differences while major layout relationships are still wrong.

## Phase 6 — Responsive reconstruction

Create explicit rules for widths not shown in the reference. Preserve the original hierarchy while reflowing:

- navigation,
- grids,
- toolbars,
- cards,
- media,
- typography.

## Phase 7 — Verification

Run the project and inspect the actual rendered page. Check console output, broken assets, layout overflow, and obvious interaction issues.

When possible, compare screenshots at the same viewport size as the reference.

## Never do

- Replace the whole app with static HTML because a screenshot is easier that way.
- Hardcode hundreds of absolute coordinates for standard layout.
- Remove existing functionality because the screenshot does not show it.
- Invent content that conflicts with the reference.
- Change colors/fonts simply because another palette looks trendier.
- Declare success without viewing the rendered result.

## Acceptance

The final page must be:

- Visually faithful.
- Responsive.
- Maintainable.
- Accessible.
- Integrated into the existing project.
- Free of obvious runtime/build errors.
