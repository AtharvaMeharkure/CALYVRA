---
name: design-critique-loop
description: Independent critique-and-refinement workflow for frontend UI. Use after a significant implementation so the builder does not simply approve its own work.
---

# Design Critique Loop

## Mission

Separate building from judging.

## Loop

```text
BUILD
↓
RENDER
↓
FRESH-EYES CRITIQUE
↓
PRIORITIZE
↓
FIX
↓
RENDER
↓
CRITIQUE AGAIN
```

## Critique lenses

### Product
Does the page communicate the product and task?

### Visual
Is hierarchy, spacing, type, color, composition, and imagery coherent?

### UX
Can a first-time user understand and complete the task?

### Responsive
Does the composition remain intentional across widths?

### Accessibility
Can keyboard and assistive-technology users understand and operate it?

### Engineering
Are the design choices maintainable and performant?

## Priority

Fix in this order:

1. task blockers
2. misleading hierarchy
3. responsive breakage
4. major visual inconsistencies
5. accessibility defects
6. interaction polish
7. decorative polish

Do not spend time polishing a weak information hierarchy.
