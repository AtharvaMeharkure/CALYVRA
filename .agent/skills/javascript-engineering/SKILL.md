---
name: javascript-engineering
description: Applies maintainable modern JavaScript patterns for browser and application code; use when writing, reviewing, refactoring, or debugging JavaScript.
---

# Javascript Engineering

## Core rules

Prefer clear, explicit code over cleverness. Use modern language features only when they improve readability or correctness.

## Data handling

- Prefer `const`; use `let` when reassignment is required.
- Avoid mutation of shared state unless the design explicitly requires it.
- Validate external data at boundaries.
- Keep transformations deterministic where possible.

## Async code

Prefer `async/await` for sequential logic. Handle failures explicitly. Do not create unhandled promise chains.

Before writing async flows, distinguish:

- independent requests → may run concurrently,
- dependent requests → sequence deliberately,
- cancelable/replaceable requests → add an appropriate cancellation or stale-response strategy.

## Errors

Do not swallow errors. Add context while preserving the original cause where supported.

## Modules

Keep modules focused. Avoid circular dependencies. Import from stable boundaries rather than reaching deep into internal implementation unless the project architecture explicitly supports it.

## Browser code

Be explicit about:

- DOM lifecycle,
- event listeners and cleanup,
- storage failures,
- network failures,
- feature/browser limitations.

## Review checklist

- Names describe intent.
- Functions are focused.
- Side effects are visible.
- Async failures are handled.
- External data is validated.
- Duplicate logic is removed.
- No unnecessary abstraction was introduced.
