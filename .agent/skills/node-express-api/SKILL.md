---
name: node-express-api
description: Builds maintainable Node.js/Express APIs with routing, validation, error handling, configuration, and clear response contracts; use when implementing or modifying backend API behavior.
---

# Node Express Api

## Workflow

1. Inspect existing server structure and middleware.
2. Identify route/controller/service/data responsibilities.
3. Preserve existing conventions.
4. Define request/response contract.
5. Validate input at the boundary.
6. Implement business logic in appropriate layer.
7. Handle failures consistently.
8. Test success and failure paths.

## Layering

Prefer a clear separation:

- route: maps HTTP request to handler,
- controller/handler: request/response concerns,
- service: business logic,
- repository/data layer: persistence concerns.

Do not add layers simply for ceremony in a tiny project.

## Validation

Validate:

- types,
- required fields,
- allowed values,
- length/range constraints,
- cross-field constraints.

Treat all client input as untrusted.

## Error handling

Use a consistent error shape. Do not leak stack traces, secrets, database messages, or internal implementation details to clients.

Log enough server-side context to debug the failure.

## Async behavior

Handle rejected promises. Use centralized error middleware where the project architecture supports it.

## API design

Keep naming and status codes consistent with the existing project. Avoid changing response shapes unnecessarily because clients may depend on them.

## Environment/configuration

Keep secrets and environment-specific configuration outside source code. Validate required configuration at startup when practical.

## Acceptance

- Request validation exists.
- Success response is stable.
- Failure response is predictable.
- Sensitive internals are not exposed.
- Existing routes remain compatible.
