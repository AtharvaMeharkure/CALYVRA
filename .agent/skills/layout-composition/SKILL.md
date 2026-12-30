---
name: layout-composition
description: Designs grid, spacing, alignment, containers, composition, and responsive page structure; use when a page feels misaligned, cramped, sparse, or visually unbalanced.
---

# Layout Composition

## Goal

Create a stable layout system where alignment and whitespace make the page feel intentional.

## Workflow

### 1. Find the main alignment axis

Identify the dominant left/right edges and repeated baselines. Most strong interfaces have a small number of alignment anchors.

### 2. Choose the container model

Typical options:

- Full-bleed sections with constrained content.
- Centered max-width container.
- Split layout.
- Sidebar + content.
- Asymmetric editorial grid.

Choose based on content, not fashion.

### 3. Establish spacing rhythm

Create a small scale and reuse it. Prefer relationship-based spacing over isolated values.

Think in layers:

- Page gutters.
- Section gaps.
- Component gaps.
- Internal padding.
- Inline spacing.

### 4. Grid decisions

Use CSS Grid for two-dimensional relationships and Flexbox for one-dimensional alignment. Use absolute positioning only for overlays, badges, decorative layers, or anchored elements that genuinely need it.

### 5. Optical alignment

Mathematical centering can look wrong. Consider icon shapes, font metrics, asymmetric logos, and visual weight. Make small adjustments only after the structural alignment is correct.

### 6. Density

Match layout density to the product:

- Data-heavy → tighter but legible.
- Marketing → more breathing room.
- Utility → compact and action-oriented.

## Responsive composition

Do not only alter widths. Define behavior for:

- Navigation.
- Columns.
- Controls/toolbars.
- Cards.
- Tables.
- Media.
- Text blocks.

## Anti-patterns

- Arbitrary `margin-left` nudges everywhere.
- Deep negative margins used to rescue bad structure.
- Absolute positioning of normal content.
- Equal-sized cards when content importance differs.
- Excessive whitespace that isolates related content.

## Review

Ask:

1. Are important elements aligned?
2. Are groups visibly grouped?
3. Is whitespace consistent?
4. Is the page balanced at desktop and mobile?
5. Does content order still make sense when columns collapse?
