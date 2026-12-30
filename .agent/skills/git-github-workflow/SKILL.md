---
name: git-github-workflow
description: Manages clean Git/GitHub workflows, feature commits, branches, pull requests, and repository hygiene; use when preparing, reviewing, or delivering changes through Git.
---

# Git Github Workflow

## Core objective

Make the repository history understandable without creating artificial noise.

## Before changing code

- Check branch and status.
- Inspect recent commits for naming/style conventions.
- Confirm remote/repository when relevant.
- Understand whether the task is on an existing feature branch.

## Commit strategy

Prefer commits that represent coherent units:

1. scaffold/setup,
2. core feature,
3. styling/UI refinement,
4. tests/verification,
5. documentation when meaningful.

Do not manufacture tiny commits merely to hit a number.

## Commit messages

Use an action-oriented, concise subject that explains the change. Match the repository's existing convention when one exists.

## Branch safety

Never force-push, reset, or rewrite history unless explicitly requested and the consequences are understood.

Do not mix unrelated changes into a feature commit.

## Pull requests

A useful PR description includes:

- what changed,
- why,
- how it was tested,
- known limitations.

## Pre-push checks

Run the project's relevant:

- lint,
- tests,
- build,
- type checks.

Inspect `git diff` and `git status` before pushing.

## Acceptance

- Diff contains intended changes only.
- No secrets/config artifacts were accidentally added.
- History tells a coherent story.
- Verification status is known.
