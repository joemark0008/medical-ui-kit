# Research: Vitals Chart

## recharts in jsdom

- **Decision**: tests render the chart with the shadcn `ChartContainer` default
  `initialDimension` (320×200) and a `ResizeObserver` stub, then assert on the custom dots.
- **Rationale**: recharts 3 draws at the initial dimension before measuring, so the SVG and
  the custom `dot` elements exist in jsdom; tooltips depend on pointer geometry, so the
  tooltip text is covered through the exported `describePoint` and the table instead.

## Status colours through CSS variables

- **Decision**: `fill="var(--color-medkit-normal)"` etc. on SVG marks.
- **Rationale**: SVG presentation attributes cannot take Tailwind classes for `fill` on
  recharts' own elements; the theme variables are the same tokens the classes resolve to, so
  the constitution's tokens-only rule holds and dark mode follows.

## No period control inside the item

- **Decision**: the consumer passes the readings for the period; controls go in `actions`.
- **Rationale**: the dataviz skill places filters in standard UI above charts, not inside the
  figure; the roadmap's "period and now" are satisfied by the caption's period and the ticks.
