---
name: react-architecture
description: Designs maintainable React component trees, boundaries, composition, props, and reusable patterns; use when creating or refactoring React applications and components.
---

# React Architecture

## Goal

Keep component boundaries aligned with responsibilities, state ownership, and reuse—not arbitrary file size.

## Before editing

Inspect:

- React version.
- Existing component conventions.
- Routing approach.
- State management.
- Data fetching.
- Styling system.
- Existing shared components.

Follow the repository's established conventions unless there is a clear reason to change them.

## Component boundaries

Split components when:

- a section has an independent responsibility,
- it is reused,
- it has complex state/interaction,
- it benefits from isolated testing,
- it obscures the parent component's purpose.

Do not split because a file exceeds an arbitrary line count.

## Props

Prefer explicit, stable props. Avoid huge "god objects" unless the component is deliberately a generic data renderer.

Use composition when a child needs flexible content structure.

## State placement

Keep state as close as practical to where it is used. Lift state only when multiple components truly need the same source of truth.

## Rendering

Keep components pure. Side effects should not happen during render. Follow the Rules of Hooks: call Hooks only at the top level of React functions or custom Hooks.

## Reuse

Before creating a new component, search for an existing equivalent. Extend it only when the new behavior is coherent with its responsibility.

## Acceptance

- Component tree is understandable.
- State has a clear owner.
- Shared UI is actually shared.
- No duplicated business logic.
- Hooks and components follow React rules.
