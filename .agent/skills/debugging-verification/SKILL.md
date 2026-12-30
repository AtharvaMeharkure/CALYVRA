---
name: debugging-verification
description: Diagnoses frontend, backend, build, runtime, dependency, and deployment failures through evidence-driven debugging; use whenever a task involves an error, broken feature, unexpected UI, or failed build.
---

# Debugging Verification

## Prime directive

Do not guess-and-patch repeatedly. Identify the earliest meaningful failure, reproduce it, isolate the cause, apply the smallest correct fix, then verify.

## Debugging loop

`Observe → Reproduce → Narrow → Hypothesize → Test → Fix → Verify → Regression-check`

## Step 1 — Capture evidence

Collect:

- exact error text,
- stack trace,
- browser console output,
- network response/status,
- command and exit code,
- recent code change,
- environment/version information.

Do not replace the actual error with a paraphrase if the exact error is available.

## Step 2 — Classify

- Syntax/parse.
- Type/static check.
- Module/import.
- Build/tooling.
- Runtime.
- Network/API.
- State/data flow.
- CSS/layout.
- Environment/deployment.

## Step 3 — Find earliest cause

For chained errors, fix the earliest root failure first. Later errors may be downstream noise.

## Step 4 — Minimize the reproduction

Reduce the problem to the smallest route/component/request/config that still fails.

## Step 5 — Fix conservatively

Prefer the smallest change that restores correct behavior while preserving project architecture.

Do not:

- disable linting just to pass,
- swallow exceptions,
- remove features to hide errors,
- downgrade dependencies without a reason,
- add random packages as a first response.

## Step 6 — Verify

At minimum:

- rerun the failing command/flow,
- check console output,
- check affected behavior,
- verify related paths were not broken.

## Common frontend debugging matrix

### UI wrong
Check DOM structure → parent layout → width constraints → overflow → typography → responsive rules → assets.

### State wrong
Check source of truth → event handler → state update → render dependency → stale closure/effect loop.

### API fails
Check URL/base path → method → request payload → auth → CORS/network → server logs → response parsing.

### Build fails
Check exact failing file → import/export → dependency/version mismatch → config → generated/cache artifacts.

## Acceptance

Never claim a bug is fixed until the failing scenario is rechecked when the environment allows it.
