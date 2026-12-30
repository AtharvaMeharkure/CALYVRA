---
name: ui-visual-validation
description: Final visual QA skill for rendered web interfaces. Use after UI implementation or redesign to prove that visual, responsive, accessibility, and state requirements are actually satisfied.
---

# Ui Visual Validation

## Principle

**Different is not the same as correct.**

Do not trust the code, a description of the changes, or the builder's confidence. Validate the rendered artifact.

## Procedure

1. Define the requested visual goals.
2. Render the default state.
3. Capture wide and narrow screenshots.
4. Compare each goal against visible evidence.
5. Search actively for failure evidence.
6. Test interactive states that materially affect the design.
7. Record remaining gaps.
8. Re-render after fixes.

## Inspect

### Visual
- hierarchy
- spacing
- alignment
- typography
- color
- contrast
- imagery
- icon consistency
- borders/radii/shadows
- visual density

### Responsive
- 320px-ish
- 390px-ish
- 768px
- 1024px
- desktop width

Check composition, not just scaling.

### States
- hover
- focus-visible
- active
- disabled
- loading
- empty
- error
- success

### Accessibility
- contrast
- visible focus
- touch target size
- readable text
- non-color-only status

## Output

Return:

| Area | Observed issue | Severity | Concrete fix |
|---|---|---|---|

Use blocker/major/minor. Never claim success without rendered evidence.
