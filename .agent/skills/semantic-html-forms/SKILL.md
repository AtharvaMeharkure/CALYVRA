---
name: semantic-html-forms
description: Implements semantic HTML, robust forms, labels, validation, and browser-native behavior; use when building or refactoring frontend markup and forms.
---

# Semantic Html Forms

## Semantic-first rules

Choose the HTML element based on meaning and browser behavior before adding classes.

Use headings to define document structure, lists for lists, links for navigation, and buttons for actions.

## Forms

Every form control should have:

- a persistent label,
- a clear name/identifier,
- appropriate input type/autocomplete where relevant,
- useful validation behavior,
- an understandable error message.

Use native validation capabilities when they improve reliability, but ensure application-level validation still handles the real business rules.

## Error UX

Avoid a single generic "Something went wrong" message for field-level validation. Show:

- what is wrong,
- what the user should do,
- where to fix it.

Preserve valid input when practical.

## Markup review

Check:

- heading order,
- landmark usage,
- button/link semantics,
- form labeling,
- table headers,
- image alternatives,
- language attributes where relevant.

## Avoid

- clickable `<div>` used as buttons,
- placeholder as label,
- nested interactive controls,
- invalid HTML structure,
- excessive ARIA used to patch incorrect native semantics.
