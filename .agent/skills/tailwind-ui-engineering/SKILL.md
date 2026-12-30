---
name: tailwind-ui-engineering
description: Builds scalable, responsive interfaces using Tailwind CSS without utility sprawl or arbitrary-value abuse; use when styling React/Next/web projects with Tailwind.
---

# Tailwind Ui Engineering

## First rule

Inspect the project's Tailwind version/configuration before writing classes. Do not assume configuration syntax from another version.

## Class organization

Group utilities logically:

1. layout/position,
2. sizing,
3. spacing,
4. typography,
5. color/background,
6. borders/radius,
7. effects,
8. interaction/responsive modifiers.

Follow the project's established class ordering convention if one exists.

## Design tokens

Prefer shared theme tokens or semantic variables when a value repeats. Do not create dozens of nearly identical arbitrary values.

## Responsive

Use mobile-first variants and let layout reflow intentionally. Use arbitrary breakpoints only when the design truly has a one-off threshold.

## Conditional classes

When class logic becomes complex, use the project's existing helper or variant pattern rather than producing unreadable template strings.

## Components

Repeated Tailwind patterns should become reusable components or variants. Do not merely copy 20 identical class lists across files.

## Arbitrary values

Use `[value]` only when:

- the design genuinely requires a specific one-off measurement,
- the value is not a missing design token,
- replacing it with a token would be misleading.

## Avoid

- `!important` as a first response.
- huge class lists duplicated everywhere.
- arbitrary values for common spacing/colors.
- fighting the layout with negative margins.
- mixing multiple styling systems without a reason.

## Acceptance

- Classes express the intended layout clearly.
- Responsive behavior is explicit.
- Repeated values are centralized.
- No unnecessary overrides.
- Styling remains maintainable as the UI grows.
