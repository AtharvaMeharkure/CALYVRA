---
name: dashboard-design
description: Designs professional data-heavy dashboards with clear KPI hierarchy, filters, tables, charts, responsive behavior, and meaningful empty/loading/error states; use for analytics, admin panels, monitoring, and reporting interfaces.
---

# Dashboard Design

## Mission

Make dense information scannable without turning the dashboard into a wall of cards.

## Dashboard hierarchy

Build in this order:

1. Page context and scope.
2. Time/filter controls.
3. Primary KPIs.
4. Important trends/comparisons.
5. Detailed breakdowns.
6. Secondary information.

Do not give every metric the same visual weight.

## KPI cards

A useful KPI card should answer:

- What is measured?
- Current value.
- Time/comparison context.
- Direction/change if meaningful.
- Optional supporting visualization.

Avoid decorative mini-charts with no analytical meaning.

## Filters

Keep filters close to the data they affect. Distinguish:

- global dashboard filters,
- section-level filters,
- sorting,
- search.

Make active filters visible and removable.

## Charts

Choose chart type based on the analytical question:

- trend over time → line/area with careful density,
- category comparison → bars,
- part-to-whole → use stacked bars or a part-to-whole visualization only when composition is important,
- distribution → histogram/box-like representation where supported,
- relationship → scatter plot.

Never use a pie/donut simply because it looks attractive.

## Tables

Use tables when exact values, scanning rows, and comparison matter. Provide:

- clear headers,
- alignment appropriate to data type,
- sorting when useful,
- pagination/virtualization when necessary,
- responsive strategy.

## Responsive behavior

Do not shrink a desktop analytics dashboard until text is microscopic. At smaller widths:

- stack filters,
- prioritize key metrics,
- collapse secondary panels,
- make tables intentionally scrollable or transform them when the use case allows.

## States

Define:

- first-use empty state,
- no-results after filtering,
- loading skeleton/progress,
- partial-data state,
- API/server failure,
- stale-data indicator when relevant.

## Visual discipline

Limit colors and emphasize only important signals. Do not color every KPI independently.

## Acceptance

A user should be able to answer the dashboard's primary question quickly, then drill into details without losing context.
