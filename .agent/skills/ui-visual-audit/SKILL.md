---
name: ui-visual-audit
description: Audits an implemented web UI for visual quality, consistency, hierarchy, alignment, spacing, states, and polish; use when reviewing, beautifying, or diagnosing why a page looks amateur or inconsistent.
---

# Ui Visual Audit

## Mission

Find the actual visual defects that make an interface feel unfinished, then fix them in priority order. Do not respond to a weak design by randomly adding decoration.

## Audit order

### 1. First impression

Within the first few seconds check:

- Can the user identify the page purpose?
- Is the primary action obvious?
- Is the visual hierarchy intentional?
- Does the interface look like one product or a collection of components?

### 2. Structural alignment

Check the dominant vertical edges, header/content alignment, section widths, card columns, and control baselines. Fix structural alignment before color or effects.

### 3. Spacing rhythm

Look for inconsistent values between:

- page sections,
- card padding,
- form controls,
- headings and paragraphs,
- icon/text pairs.

Cluster repeated values into a scale instead of patching each instance independently.

### 4. Typography audit

Check:

- heading hierarchy,
- weight contrast,
- line-height,
- text measure,
- truncation,
- label/readability balance,
- long text behavior.

### 5. Surface audit

Check whether cards, borders, shadows, backgrounds, and blur create a coherent depth model. If everything has a shadow, reduce the shadow vocabulary.

### 6. Interaction audit

Check interactive elements for:

- discoverable affordance,
- hover,
- focus-visible,
- active,
- disabled,
- loading feedback.

### 7. Content audit

Look for placeholder-like copy, inconsistent capitalization, fake metrics, awkward empty spaces caused by unrealistic content, and buttons whose labels do not explain the action.

### 8. Responsive audit

Check narrow and wide states for:

- overflow,
- clipped elements,
- accidental wrapping,
- awkward empty columns,
- oversized header controls,
- unusable touch targets.

## Fix priority

1. Broken/incorrect behavior.
2. Major layout misalignment.
3. Hierarchy/typography.
4. Spacing inconsistency.
5. Contrast/accessibility.
6. Surface/effect refinement.
7. Decorative polish.

## Anti-pattern

Do not make 20 micro-edits before fixing one obvious structural mistake.

## Acceptance

After the audit, the UI should have fewer visual rules, not more: stronger hierarchy, more consistent spacing, fewer arbitrary values, and clearer interaction states.
