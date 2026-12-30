---
name: react-state-effects
description: Chooses and implements React state, effects, memoization, and event patterns without unnecessary complexity; use when debugging re-renders, effects, state synchronization, or component behavior.
---

# React State Effects

## State decision tree

Use local state when:

- one component owns it,
- it represents UI state,
- it has no broader consumers.

Lift state when:

- sibling components need the same source of truth.

Use context or a state library when:

- many distant parts of the tree genuinely share state,
- prop drilling is materially harming architecture.

## Effects

Treat `useEffect` as a mechanism for synchronizing with external systems, not as a default place to put application logic. Ask:

- Am I syncing with the network, browser API, subscription, timer, or imperative library?
- Could this value be derived during render instead?
- Could an event handler perform the action directly?

Avoid effect chains where state A updates effect B, which updates state C, causing avoidable renders and complexity.

## Dependencies

Do not silence dependency warnings merely to make them disappear. Understand the closure and dependency relationship, then redesign if necessary.

## Async effects

Handle cancellation/stale results when a component can unmount or requests can overlap.

## Memoization

Use `useMemo`/`useCallback` when they prevent meaningful repeated work or stabilize a dependency/prop boundary that actually matters. Do not scatter memoization everywhere.

## Debugging rerenders

Inspect:

- parent rerenders,
- changing props,
- state updates,
- context value identity,
- unstable objects/functions,
- effect loops.

Fix the source of churn instead of adding memoization blindly.
