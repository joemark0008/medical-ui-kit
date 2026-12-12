# Implementation Plan: Vitals Chart

**Branch**: `022-vitals-chart` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

A `vitals-chart` registry item (category clinical): a `figure` with a header (latest value,
status word, reference), a recharts `LineChart` inside the shadcn `ChartContainer` with a
`ReferenceArea` band, `ReferenceLine` critical bounds, status-coloured custom dots and a
tooltip with the word, a visually hidden caption, and a readings `Table`. Reuses
`vitalDefinitions`, `assessVital`, `statusLabel`, `formatVitalValue` and `formatRange` from
`vitals-card`.

## Constitution Check

- I: one file; colours in one map. ✔ II: shadcn `chart`, `table`, `skeleton`, `@medkit/vitals-card`;
  tokens via CSS variables (`var(--color-medkit-*)`). ✔ III: figure + caption + img role + table;
  words everywhere colour is used. ✔ IV: ranges are the vitals-card defaults, documented. ✔
  V: one series, one axis, no period picker, no zoom. ✔
- Dataviz skill: line for change over time; one series so no legend; 2px line, points ≥ 7px
  (flagged 10px); recessive grid; crosshair tooltip with the value strong; status colours only
  for state with a word; a table view exists; one y axis.

## Design

- `assessPoints(points, range)` → sorted `{ t, status, word }`; `valueDomain(points, range)`
  pads by a tenth; `describePoint(point, unit, digits)` → "102 bpm, High".
- `vitalsChartVariants = cva('flex min-w-0 flex-col rounded-xl', { variant: { default: card +
ring, plain, outline }, dense: { true: 9rem plot, false: 13.75rem plot } })` with the plot
  height as a CSS variable the `ChartContainer` reads (`h-(--vitals-chart-height)`).
- Custom `dot` renders `circle[data-slot=vitals-point][data-status]`; tooltip is a small
  component showing time, value + unit and the word in the status tone.

## Complexity Tracking

None.
