---
name: ux-information-architecture
description: Designs user flows, information architecture, navigation, task paths, and interaction decisions for web products; use when planning or fixing how users move through a UI.
---

# Ux Information Architecture

## Goal

Reduce cognitive load and friction while keeping the interface understandable. The output is not a pretty screen; it is a coherent task flow that users can predict and recover from.

## Use when

- Designing navigation, onboarding, dashboards, forms, multi-step flows, or information-heavy pages.
- A UI "looks good" but feels confusing.
- Users are unsure what to click next.
- The page contains too much information or too many competing actions.

## Workflow

### 1. Identify the user's job

Write the task as one sentence: "The user needs to ___ so that ___." Distinguish the primary task from supporting tasks.

### 2. Map the flow

Represent the flow as:

`Entry → orientation → decision → action → feedback → next step`

For complex flows add alternate paths for:

- Validation failure.
- Missing data.
- Network failure.
- Permission restrictions.
- Cancellation/back navigation.
- Empty state.

### 3. Information architecture

Group information according to user meaning, not database structure. Do not expose internal implementation concepts if users think in different terms.

Use hierarchy:

- Global navigation.
- Page-level context.
- Primary content.
- Supporting information.
- Secondary actions.
- System feedback.

### 4. Navigation decisions

Use a persistent navigation pattern when users switch between sibling destinations frequently. Use local tabs for closely related views that share the same context. Use filters for changing a dataset view, not for changing the conceptual destination.

Avoid more navigation layers than the task needs.

### 5. Interaction design

Every interactive element should answer:

- What is it?
- What happens if I use it?
- What state is it in?
- What will confirm that it worked?
- Can I undo or recover?

### 6. Forms

Order fields from high-confidence, easy-to-answer information toward more difficult or dependent decisions when possible. Group related fields. Keep labels persistent and explicit. Use validation close to the source of the problem.

Do not rely on placeholder text as the only label.

### 7. Empty, loading, and error states

Never design only the "happy path". Define:

- Empty but expected.
- Loading.
- Partial data.
- Permission denied.
- Validation error.
- Server/API error.
- Retry path.
- Success confirmation.

### 8. Cognitive-load review

Remove or defer:

- Duplicate information.
- Unnecessary choices.
- Decorative controls.
- Technical jargon users do not need.
- Simultaneous competing CTAs.

Progressively disclose advanced controls.

## Decision tree

- If the user is choosing between destinations → navigation.
- If the user is comparing views of the same content → tabs/segmented controls.
- If the user is narrowing a dataset → filters/search/sort.
- If the user is performing a consequential action → explicit confirmation plus recovery strategy where appropriate.
- If the user must complete several dependent actions → stepper/multi-stage flow only when dependency warrants it.

## Verification

Walk through the flow as if you know nothing about the implementation. At each step ask:

1. What do I know?
2. What can I do?
3. What should I do next?
4. What feedback will I receive?
5. What if I make a mistake?

If any answer is unclear, revise the interface rather than adding more explanatory text.
