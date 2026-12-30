---
name: form-ux
description: Designs usable forms, validation, field grouping, error recovery, and submission feedback; use when creating sign-up, login, profile, upload, checkout, settings, or multi-step forms.
---

# Form Ux

## Goal

Minimize completion friction while preserving accuracy and user control.

## Before implementation

Classify fields:

- required vs optional,
- user-entered vs inferred,
- sensitive vs ordinary,
- independent vs dependent.

Remove fields that can be derived reliably.

## Ordering

Use an order that matches the user's mental model. Group fields by meaning rather than database schema.

## Labels

Use visible labels. Placeholder text can provide examples, not replace labels.

## Input design

Use the most appropriate native input type and browser autocomplete hints. Choose input formatting that helps the user rather than fighting it.

## Validation timing

Avoid aggressive validation that interrupts typing. Prefer validating at meaningful boundaries such as blur, submit, or after the user has provided enough information.

## Errors

An error message should say:

1. What is wrong.
2. Where it is wrong.
3. How to fix it.

Do not clear a whole form because one field fails.

## Async submit

On submission:

- prevent accidental duplicate submissions,
- show progress,
- preserve input,
- handle failure clearly,
- confirm successful completion.

## Sensitive actions

For irreversible/high-impact actions, make consequences clear and provide confirmation or recovery as appropriate.

## Acceptance

A user can complete the form using keyboard or touch, understands each field, can recover from errors, and does not lose valid work unexpectedly.
