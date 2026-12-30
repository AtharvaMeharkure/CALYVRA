---
name: database-integration
description: Designs and integrates application data models, queries, indexing, transactions, and persistence boundaries; use when connecting a frontend/backend project to SQL or NoSQL data stores.
---

# Database Integration

## First step

Inspect the existing schema, ORM/query library, migration strategy, and naming conventions before changing data structures.

## Data modeling

Model around business entities and access patterns. Avoid denormalization unless there is a demonstrated reason.

For relational systems consider:

- keys,
- constraints,
- relationships,
- nullability,
- unique rules,
- indexes.

## Queries

Fetch only fields actually needed. Avoid N+1 patterns. Use parameterized queries or the ORM's safe parameterization mechanisms.

## Transactions

Use transactions when multiple changes must succeed or fail together. Keep transaction scopes tight.

## Migrations

Never silently change production schema without a migration plan. Migration files should be deterministic and reversible when the project workflow requires it.

## Performance

Optimize based on query evidence. Consider:

- indexes,
- query shape,
- pagination,
- joins/population,
- aggregation cost.

Do not add indexes blindly; each index has write/storage costs.

## Security

- Validate authorization before sensitive reads/writes.
- Never trust client-provided owner/user identifiers without server-side authorization checks.
- Never concatenate untrusted values into query strings.

## Acceptance

- Model is consistent with existing conventions.
- Data integrity is protected.
- Queries are parameterized.
- Authorization is enforced.
- Changes are migrated safely.
