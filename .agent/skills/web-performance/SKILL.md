---
name: web-performance
description: Optimizes frontend loading, rendering, interaction, image delivery, and runtime behavior; use when a web app feels slow, ships heavy assets, or needs a performance pass.
---

# Web Performance

## Objective

Optimize based on observed bottlenecks rather than cargo-cult micro-optimizations.

## Workflow

1. Establish the page's purpose and critical path.
2. Identify largest assets and blocking work.
3. Check network waterfall and bundle composition where available.
4. Check render/re-render behavior.
5. Optimize images and media.
6. Remove unnecessary client work.
7. Re-measure.

## Loading

Prioritize:

- critical content,
- font loading strategy,
- above-the-fold images,
- code needed for initial interaction.

Defer noncritical work.

## Images

- Use appropriate formats/quality.
- Provide dimensions/aspect ratios when possible.
- Avoid shipping desktop-sized assets to tiny screens when responsive alternatives are available.
- Lazy-load below-the-fold media when appropriate.

## JavaScript

Reduce:

- unnecessary dependencies,
- large client bundles,
- duplicate logic,
- unnecessary re-renders,
- work performed during render.

Do not memoize everything. Measure or identify a real repeated cost first.

## Layout stability

Reserve space for media and dynamic content. Avoid late UI jumps caused by missing dimensions or injected elements.

## Core Web Vitals awareness

Use LCP for loading, INP for responsiveness, and CLS for visual stability. When measuring field data, the widely used recommendation is to look at the 75th percentile and target good thresholds. Verify current thresholds from official web performance documentation before hardcoding values into project policy.

## Acceptance

- [ ] Major bottleneck identified.
- [ ] Optimization is tied to evidence.
- [ ] Visual behavior remains correct.
- [ ] Error handling remains intact.
- [ ] Re-measurement performed when tooling allows.
