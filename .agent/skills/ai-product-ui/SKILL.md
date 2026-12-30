---
name: ai-product-ui
description: Designs trustworthy AI product interfaces for chat, generation, analysis, prediction, uploads, streaming, explanations, and uncertainty; use when integrating AI capabilities into a web UI.
---

# Ai Product Ui

## Objective

Make AI behavior understandable, controllable, and useful. Do not present generated output as guaranteed truth.

## AI interaction model

Model the flow explicitly:

`Input → validation → processing → streaming/progress → result → explanation/actions → recovery`

## Loading states

AI operations may take longer than ordinary UI actions. Provide:

- immediate acknowledgement,
- meaningful progress when measurable,
- cancellation when supported,
- clear failure/retry state.

Do not fake progress with percentages that have no technical basis.

## Generated content

Distinguish:

- user input,
- model output,
- retrieved evidence/data,
- system status,
- human-authored content.

## Confidence and uncertainty

When the system can provide meaningful uncertainty, represent it carefully. Avoid invented confidence percentages.

## Streaming

For streamed text/results:

- show partial output without layout jumps,
- indicate ongoing generation,
- handle interruption,
- preserve completed content when possible.

## File/image analysis flows

Use explicit stages:

1. Select/upload.
2. Validate.
3. Upload/process.
4. Analyze.
5. Review result.
6. Retry/replace when needed.

## Explainability

When explanations are useful, show evidence, factors, or reasoning summaries at the right level for the audience. Do not fabricate citations or pretend to expose hidden chain-of-thought.

## Error UX

Separate:

- invalid user input,
- unsupported file/type,
- authentication failure,
- quota/rate limit,
- model/service outage,
- malformed model output.

Give actionable recovery.

## Acceptance

AI UI is transparent about what the system is doing, resilient to delays/failures, and avoids overclaiming certainty.
