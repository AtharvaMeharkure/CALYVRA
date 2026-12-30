---
name: nextjs-production
description: Implements and maintains production Next.js applications using the project's installed version and App Router conventions when applicable; use for routing, layouts, server/client boundaries, data fetching, caching, metadata, and deployment behavior.
---

# Nextjs Production

## Version discipline

First inspect `package.json` and the installed Next.js version. Use documentation matching that version. Never assume that a remembered API is current.

## App Router decision

If the project uses `app/`, preserve the App Router architecture. Do not migrate to another router merely to complete a small feature.

## Server/client boundary

Treat Server Components as the default in App Router. Add `'use client'` only when the component truly needs browser APIs, interactive state, client-only effects, or client-side event handlers.

Keep the client boundary as small as practical.

## Routing

Use file-system routing conventions from the installed Next.js version. Preserve route structure and shared layouts.

Before adding a route:

- find neighboring routes,
- inspect layouts,
- check loading/error/not-found behavior,
- check metadata conventions.

## Data fetching

Choose the data-fetching approach based on:

- request locality,
- caching needs,
- freshness requirements,
- authentication context,
- interactivity.

Do not fetch the same data repeatedly across nested components when the architecture allows a shared source.

## Loading and error states

Use framework-supported loading and error boundaries where appropriate. Make loading UI preserve layout shape to reduce visual shift.

## Images and fonts

Use framework image/font facilities where they match the project needs. Avoid bypassing them without a reason.

## Metadata / SEO

Define page metadata intentionally. Ensure titles/descriptions and share/social metadata match the actual page.

## Environment variables

Never expose server-only secrets to client code. Inspect variable naming conventions and framework rules before changing environment usage.

## Deployment checklist

- Build succeeds.
- Production start succeeds when relevant.
- Routes resolve.
- Environment variables are defined correctly.
- Server/client boundaries are valid.
- No accidental secret exposure.
- Dynamic behavior works in production mode.
