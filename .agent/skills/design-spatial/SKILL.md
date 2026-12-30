---
name: design-spatial
description: Rendered spatial-composition and layout-verification skill. Use when alignment, whitespace, hierarchy, overflow, visual balance, or task flow is important.
---

# Design Spatial

## Mission

Source code is not the visual artifact. Judge the rendered page.

## Mandatory render loop

1. Run the application.
2. Capture the real page.
3. Inspect desktop and narrow views.
4. Identify the highest-impact spatial defect.
5. Fix it.
6. Render again.

## Spatial checklist

Inspect:

- container width
- alignment axes
- vertical rhythm
- section spacing
- text wrapping
- image crop
- card relationships
- visual weight
- whitespace
- sticky/fixed layers
- overlays
- z-index
- control proximity

## Task-order layout

Arrange the interface in the same order the user thinks and acts.

`orient → work → review → confirm`

Avoid unnecessary scroll-back and cursor travel.

## Blocking overflow gate

Measure:

```js
document.documentElement.scrollWidth - document.documentElement.clientWidth
```

Check normal desktop, ≤1024px, and approximately 390px. The result must be `0`.

Do not "fix" overflow by hiding it.

Common root causes:

- `100vw`
- fixed widths
- nowrap rows
- flex children without `min-width: 0`
- long unbroken strings
- edge-pinned absolute elements
- negative margins
- oversized transforms

## Balance

Judge visual weight from the rendered result, not source code. Check whether the primary task surface dominates passive decoration and whether the page feels visually stable.

## Completion

- [ ] Wide render inspected.
- [ ] Narrow render inspected.
- [ ] Overflow measured.
- [ ] Alignment axes are coherent.
- [ ] Primary work surface has appropriate weight.
- [ ] No accidental collisions.
