---
name: asset-strategy
description: Selects, prepares, crops, names, loads, and integrates images, illustrations, logos, and visual assets for production web interfaces; use when a design depends on imagery or when assets make a page look low quality.
---

# Asset Strategy

## Asset workflow

1. Inventory available project assets before searching for replacements.
2. Prefer provided/approved assets.
3. Match aspect ratio and composition to the intended container.
4. Optimize delivery without visibly damaging quality.
5. Use meaningful filenames and predictable directories.

## Image composition

Choose `object-fit`/cropping behavior based on the visual role:

- `cover` for fixed visual containers where cropping is intentional.
- `contain` for logos/products that must remain fully visible.
- natural sizing for editorial content where image proportions matter.

## Quality

Avoid stretched, blurry, incorrectly cropped, or mismatched-resolution assets.

## Decorative vs meaningful

Meaningful images need useful alternative text. Purely decorative images should not clutter the accessible name tree.

## Logos

Preserve logo proportions and clear space. Do not apply filters or transformations that distort brand identity unless explicitly requested.

## Acceptance

Assets fit the layout, load reliably, preserve intended composition, and do not cause avoidable layout shift or accessibility problems.
