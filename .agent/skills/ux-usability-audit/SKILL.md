---
name: ux-usability-audit
description: Interactive UX audit skill based on task completion and usability heuristics. Use when an interface looks polished but feels confusing, inefficient, hard to learn, or difficult to recover from.
---

# Ux Usability Audit

## Goal

Evaluate whether a first-time user can complete the primary task without being taught the interface.

## Procedure

1. State the primary task.
2. Start from the default first-load state.
3. Trace the real task.
4. Record friction at each step.
5. Evaluate visibility, conventions, control, consistency, error prevention, recognition, efficiency, minimalist presentation, recovery, and contextual help.
6. Fix blockers first.
7. Re-render and repeat.

## Check

- Is the next action obvious?
- Does every action provide feedback?
- Can users recover from mistakes?
- Are controls near the place where the decision happens?
- Are unfamiliar gestures discoverable?
- Are advanced options progressively disclosed?
- Does the interface remember the user's place?
- Are errors actionable?
- Are repeated actions efficient?

## Instruction-wall test

If a paragraph is required to explain how to use a basic interaction, investigate whether the UI lacks a visible affordance.

## Output

`Heuristic → located finding → severity → implementation fix`

Do not optimize for abstract prettiness. Optimize for task clarity.
