---
name: codebase-analysis-safe-editing
description: Provides a disciplined agent workflow for understanding a codebase, planning changes, editing safely, and verifying results; use on any nontrivial coding task in an existing project.
---

# Codebase Analysis Safe Editing

## Operating sequence

`Understand → Plan → Change → Verify → Summarize`

## 1. Understand

Before modifying code, inspect only the files needed to establish:

- project type/framework,
- package manager,
- relevant route/page,
- relevant components,
- styling system,
- data/API dependencies,
- existing tests/scripts.

Search before creating a new abstraction or utility.

## 2. Plan

Create a short internal plan:

- files to inspect,
- files to change,
- behavior to preserve,
- likely risks,
- verification steps.

For a small change, keep the plan small. Do not invent architecture work that the request does not need.

## 3. Change safely

Rules:

- Make the smallest coherent change.
- Preserve unrelated functionality.
- Follow existing conventions.
- Reuse existing components.
- Avoid unnecessary dependency changes.
- Never overwrite secrets or configuration blindly.
- Avoid large rewrites when a targeted edit solves the problem.

## 4. Verify

Depending on task, run:

- lint,
- type check,
- tests,
- build,
- dev server check,
- route check,
- browser/UI review.

If a browser is available, inspect the actual rendered UI for visual tasks.

## 5. Regression check

Ask:

- Did the requested behavior change correctly?
- Did existing routes/components continue to work?
- Did responsive behavior regress?
- Did imports/build remain healthy?
- Did the change introduce duplicate logic?

## Special rule for UI tasks

Do not stop at source-code validity. A page can compile and still look wrong. Render it and inspect spacing, alignment, typography, overflow, and interaction states when tooling permits.

## Special rule for debugging

Do not change multiple unrelated variables at once. Make the smallest testable change, then re-run the failing scenario.

## Stop conditions

Stop editing when:

- the requested change is complete,
- verification passes or remaining limitations are clearly identified,
- additional changes would be speculative.
