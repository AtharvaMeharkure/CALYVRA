---
name: web-animation-motion
description: Designs restrained, accessible motion and interaction feedback for web interfaces; use when adding transitions, microinteractions, page motion, hover effects, or scroll animation.
---

# Web Animation Motion

## Principles

Motion should explain change, preserve continuity, provide feedback, or create intentional emphasis. It should not compensate for poor layout.

## Motion hierarchy

Use three levels:

1. Micro: hover, focus, pressed, toggles.
2. Component: menus, dialogs, cards, loading states.
3. Page: route/section transitions or intentional hero motion.

Keep most interactions short and predictable. Reserve longer motion for spatial transitions or clearly intentional storytelling.

## Workflow

- Identify trigger.
- Identify what changes.
- Decide whether the user needs motion to understand the change.
- Select property types carefully.
- Add reduced-motion behavior.
- Verify input responsiveness.

## Preferred properties

Favor compositor-friendly transforms and opacity for routine transitions. Animate layout properties only when the effect is necessary and performance has been considered.

## Interaction states

For buttons and controls, prioritize:

- hover,
- focus-visible,
- active/pressed,
- loading/disabled.

Do not make hover the only confirmation on touch devices.

## Motion accessibility

Respect `prefers-reduced-motion`. Reduce or remove nonessential movement while preserving state/meaning.

## Avoid

- constant floating animations,
- excessive parallax,
- long page intros before content is usable,
- bouncing every component on load,
- animations that delay primary actions,
- motion that makes reading difficult.

## Acceptance

Motion feels integrated into the product language, does not block interaction, supports understanding, and degrades gracefully when reduced motion is requested.
