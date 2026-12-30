---
name: frontend-testing
description: Creates focused frontend unit, integration, and end-to-end tests based on user-visible behavior and risk; use when adding tests or verifying a UI feature after implementation.
---

# Frontend Testing

## Testing strategy

Test behavior and contracts, not implementation details unless the implementation itself is the contract.

## Test layers

### Unit

Use for deterministic transformations, utilities, validators, and isolated logic.

### Integration

Use for component interactions, forms, API boundaries, state transitions, and router behavior.

### E2E

Use for critical user journeys such as sign-in, checkout, core CRUD, file upload, or navigation across key pages.

## Prioritize risk

Test first:

- authentication/authorization paths,
- destructive actions,
- complex validation,
- data transformation,
- critical forms,
- responsive behavior that can break primary use.

## UI test rules

Prefer queries based on:

- accessible role,
- label,
- visible text,
- semantic relationship.

Avoid selectors based purely on CSS class names or DOM depth unless necessary.

## Test cases

For a feature, consider:

- normal success,
- empty input/data,
- boundary values,
- invalid input,
- loading,
- network failure,
- permission failure,
- retry/recovery,
- mobile interaction where relevant.

## Anti-patterns

- Snapshot-everything testing with low signal.
- Testing internal implementation when behavior is what matters.
- Giant E2E tests that cover unrelated features.
- Tests that depend on timing sleeps instead of stable conditions.

## Acceptance

Tests should fail for real regressions, pass for valid behavior, and remain understandable to another developer.
