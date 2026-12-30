---
name: deployment-production
description: Prepares and troubleshoots web projects for production deployment, especially Vercel and similar hosts; use when builds fail, deployment behaves differently from local development, or production configuration must be prepared.
---

# Deployment Production

## Workflow

1. Identify framework/build command.
2. Identify package manager from lockfile.
3. Inspect build scripts.
4. Identify required environment variables.
5. Run production build locally when practical.
6. Check output/route behavior.
7. Configure host-specific settings only when necessary.
8. Verify deployment logs.

## Do not assume

- The host uses the same Node version as local.
- Environment variables are present.
- File paths are case-insensitive.
- Dev-only dependencies exist in production.
- Server-only code can run in the browser.

## Build debugging

When deployment fails, capture the exact failing step. Separate:

- dependency installation,
- compilation/type check,
- lint,
- asset generation,
- runtime startup,
- route generation.

Fix the actual step rather than changing unrelated settings.

## Environment variables

Document:

- required variables,
- public vs server-only variables,
- expected format,
- environment scope.

Never commit secrets.

## SPA routing

If the app uses client-side routing, verify host configuration supports the routing strategy when direct navigation to nested routes is required.

## Production verification

Check:

- root route,
- key routes,
- API calls,
- assets/fonts,
- authentication if present,
- mobile layout,
- console/network errors.

## Acceptance

Deployment is not complete merely because the host reports a successful build. Verify the actual deployed behavior.
