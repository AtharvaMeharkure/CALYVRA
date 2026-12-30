---
name: project-bootstrap
description: Bootstraps or restructures a web project without destroying existing architecture; use when starting a project, organizing folders, or preparing a codebase for scale.
---

# Project Bootstrap

## First principle

Inspect before creating. The existing package manager, framework, routing, styling, and deployment setup are architectural inputs.

## For a new project

Establish only what the project needs:

- application entry,
- routes/pages,
- components,
- reusable UI/primitives,
- features/domain modules when justified,
- services/API layer,
- utilities,
- assets,
- tests.

Avoid speculative folders for technologies not used.

## Feature vs layer organization

Prefer feature/domain grouping when a product has many related screens and behavior. Prefer simple layer-based organization for small projects. Use hybrid structures when the boundary is clear.

## Folder rules

- Keep components near their primary consumers when they are local.
- Put reused primitives in shared locations.
- Keep business logic out of visual components when it becomes nontrivial.
- Keep API clients separated from presentation code.

## Restructuring existing projects

Create a migration plan before moving files. Preserve import behavior, routes, public paths, environment assumptions, and deployment scripts.

Do not reorganize every file simply because a theoretical structure looks cleaner.

## Completion checklist

- [ ] Entry points still work.
- [ ] Routes unchanged unless intentionally changed.
- [ ] Imports resolve.
- [ ] Build passes.
- [ ] No orphaned duplicate directories.
- [ ] New structure has a documented reason.
