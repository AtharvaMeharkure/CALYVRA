---
name: ui-design-foundation
description: Establishes a professional visual direction for web interfaces and product screens; use when designing, redesigning, beautifying, or implementing UI and when a page must look intentional rather than generic.
---

# Ui Design Foundation

## Purpose

Create interfaces that feel designed by a competent product/UI team rather than assembled from default components. Treat visual quality as a system: hierarchy, spacing, typography, color, shape, contrast, imagery, interaction, and consistency must reinforce the product goal.

## Use this skill when

- Building a new page, component, landing page, dashboard, portfolio, SaaS screen, e-commerce surface, or internal tool.
- Redesigning or beautifying an existing UI.
- Translating a visual brief or screenshot into a production interface.
- A user asks for a "modern", "premium", "professional", "clean", "beautiful", "attractive", or "polished" interface.

## Do not use this skill as the only authority when

- The task is primarily backend behavior with no UI impact.
- The project has a strict existing design system that must remain unchanged; in that case, inspect and preserve it first.

## Core operating principles

1. Design before styling. Identify the information hierarchy and primary user action before choosing colors, effects, or decoration.
2. Prefer a clear visual concept over a collection of trendy effects.
3. Use a small, coherent set of spacing, radius, elevation, type, and color tokens.
4. Every visual element must have a purpose: hierarchy, grouping, feedback, affordance, identity, or delight.
5. Avoid generic AI aesthetics: default gradients, random glass cards, excessive rounded corners, excessive shadows, decorative blobs, and meaningless animation.
6. Preserve the existing visual identity when modifying an existing project unless the user explicitly requests a redesign.
7. Prefer real content dimensions and realistic text lengths while designing; never rely on short placeholder text to make layout look good.
8. Build mobile intentionally rather than shrinking desktop.

## Design process

### Phase 1 — Understand the product

Extract:

- Product type and audience.
- Page purpose.
- Primary task and primary CTA.
- Secondary actions.
- Information density.
- Brand tone: e.g. technical, editorial, playful, premium, clinical, utilitarian.
- Required platform constraints.

If critical information is missing, make the smallest reasonable assumption and document it internally rather than inventing business requirements.

### Phase 2 — Establish the visual direction

Define before implementation:

- Visual mood and design language.
- Surface strategy: flat, layered, bordered, elevated, image-led, etc.
- Container strategy and max-width.
- Typography roles.
- Primary/secondary/accent colors.
- Radius scale.
- Border and shadow strategy.
- Interaction emphasis.

Use restraint. One dominant idea is better than five competing effects.

### Phase 3 — Create hierarchy

For each screen identify:

1. What should users see first?
2. What should they understand second?
3. What action should be obvious?
4. What content can be visually de-emphasized?

Use size, weight, contrast, whitespace, grouping, position, and repetition to create hierarchy.

### Phase 4 — Build the component system

Create or reuse primitives for:

- Page shell/container.
- Heading and text styles.
- Buttons and links.
- Input controls.
- Cards/surfaces.
- Badges/chips.
- Navigation.
- Modal/popover.
- Feedback states.

Do not create near-duplicate components with slightly different padding or radius.

### Phase 5 — Interaction states

For every interactive control consider:

- Default.
- Hover.
- Focus-visible.
- Active/pressed.
- Disabled.
- Loading.
- Success/error when relevant.

States should be visually related but distinguishable.

### Phase 6 — Responsive behavior

Design explicit transformations for narrow widths:

- Horizontal groups may stack.
- Sidebars may collapse.
- Tables may scroll or become cards.
- Dense navigation may become a menu.
- Decorative content may reduce, but never hide required information without an intentional alternative.

### Phase 7 — Quality pass

Check:

- Hierarchy is obvious within a few seconds.
- Spacing is systematic.
- Typography is readable.
- Contrast supports comprehension.
- Components look related.
- No element looks accidentally cramped or floating.
- The page still looks coherent with long labels and realistic data.
- Motion is purposeful.

## Anti-patterns

Do not:

- Start by adding gradients, shadows, blur, or animations before structure exists.
- Use five different button styles without a product reason.
- Use huge text solely to make a hero look impressive.
- Use icons without labels where meaning would be ambiguous.
- Center every section by default.
- Make every card rounded and elevated.
- Copy a popular aesthetic without matching the product context.
- Replace an existing working design with a different design language unless asked.

## Output contract

For implementation tasks, produce code that is:

- Consistent with the existing stack.
- Componentized but not over-engineered.
- Responsive.
- Accessible.
- Visually intentional.
- Free from avoidable console/build errors.

## Acceptance checklist

- [ ] Primary action is visually clear.
- [ ] Visual hierarchy is coherent.
- [ ] Typography roles are distinct.
- [ ] Spacing follows a consistent scale.
- [ ] Components reuse shared primitives.
- [ ] Hover/focus/disabled states exist where needed.
- [ ] Mobile composition is intentional.
- [ ] Existing functionality is preserved.
- [ ] No generic decorative effects were added without purpose.
