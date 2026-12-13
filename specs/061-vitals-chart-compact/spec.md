# Feature Specification: Vitals Chart (compact)

**Feature**: `061-vitals-chart-compact` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Read a vital at a glance on a dashboard (P1)

A clinician scanning a ward dashboard sees one small tile per vital: the latest value large with
its unit and status in words ("High", "Critical low"), the change since the reading before ("Down
16 bpm since 20:00"), a small trend line over the reference band, and the lowest and highest values
of the period.

**Acceptance**: given five heart-rate readings ending at 120 bpm, the tile shows "120", "bpm",
"High", "Down 16 bpm since 20:00", "Min 72 bpm", "Max 136 bpm" and "Ref 60–100"; flagged readings
are dots on the line, normal ones are not.

### User Story 2 - Same readings for every reader (P2)

A screen reader hears the caption (count, period, latest with its word, change, extremes,
reference) and can read every reading in a table; `showTable` shows the table visibly.

### Edge Cases

- One reading: no change line. No readings: "No readings", no table. Loading: placeholders and `aria-busy`.
- Custom vitals take `label`, `unit`, `range` and `fractionDigits` like `vitals-chart`.

## Requirements

- **FR-001** Same `VitalsChartProps` and `VitalPoint` readings as `vitals-chart`.
- **FR-002** Status and change always in words; colour and icons are extra cues only.
- **FR-003** Sparkline on the shadcn `chart` primitive, hidden from assistive tech (the caption and table carry it).
- **FR-004** `variant` (default/plain/outline, same keys as the base) from exported
  `vitalsChartCompactVariants`, `dense`, `data-variant` on the root.
- **FR-005** Docs: on the Vitals Chart page (`designOf: 'vitals-chart'`, design "Compact").

## Success Criteria

- **SC-001** Four tiles fit one row at 1100 px; a tile reads at 240 px wide.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base chart is labelled design "Chart".
