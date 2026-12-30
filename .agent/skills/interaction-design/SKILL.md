---
name: interaction-design
description: Designs clear interaction behavior, affordances, feedback, micro-interactions, and state transitions for web interfaces; use when defining interactive elements, hover/focus/active states, feedback cues, or button/control affordances.
---

# Interaction Design

## Interaction contract

For every interactive element define:

`intent → trigger → immediate feedback → resulting state → recovery`

## States

For every interactive control define and style:

- `default`: Initial idle state with clear visual affordance.
- `hover`: Pointer presence cue (subtle tonal shift, lift, or border).
- `focus-visible`: High-contrast keyboard focus ring (never rely on browser default outline: none without replacement).
- `pressed` / `active`: Tactical feedback upon click/touch.
- `selected`: Persistent state for toggles, tabs, or radio items.
- `disabled`: Muted appearance with `aria-disabled="true"` and non-interactive behavior.
- `loading`: Inline spinner or pulse indicator replacing or accompanying the label.
- `success`: Immediate positive feedback upon completion.
- `error`: Actionable error styling paired with text or icon.

## Affordance

Users should never have to guess whether an element is clickable, draggable, editable, expandable, or selectable:

- Buttons must look clickable (distinct surface, elevation, or border).
- Links in body copy must be visually distinguishable from static text.
- Non-obvious gestures require a visible cue or an equivalent accessible control.

## Motion & transitions

Motion must serve a communicative purpose:

- **Continuity:** Smooth transitions between states.
- **Hierarchy:** Guiding attention to newly appearing content.
- **Spatial relationship:** Panels slide from the originating control.
- **Feedback:** Confirmation pulses or success checks.

Prefer GPU-accelerated CSS properties (`transform`, `opacity`). Always respect `@media (prefers-reduced-motion: reduce)`.

## Micro-interaction quality

A high-quality interaction is:

- **Fast:** Transitions under 200ms for hover, 300ms for layout reveals.
- **Predictable:** Follows standard web interaction conventions.
- **Reversible:** Destructive or consequential actions allow cancellation or undo.
- **Directly connected:** Feedback appears at the point of action.

## Acceptance

- [ ] Every interactive control has visible hover, focus-visible, and active states.
- [ ] Keyboard navigation operates seamlessly (`Tab`, `Enter`, `Space`, `Escape`).
- [ ] Loading and disabled states prevent double submission.
- [ ] Motion is subtle, purpose-driven, and respects reduced-motion settings.
