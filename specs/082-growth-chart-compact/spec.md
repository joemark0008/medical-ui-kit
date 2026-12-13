# Feature Specification: Growth Chart (compact)

**Feature**: `082-growth-chart-compact` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - See where a child stands at a glance (P1)

A clinician opening a well-child visit sees one tile per measure the references cover (weight,
length/height, head circumference, BMI): the latest value and age, the percentile in words
("55th percentile"), the change since the previous visit ("+1.3 kg since 6 m (was 62nd
percentile)") and a small sparkline of the percentile over time.

**Acceptance**: with the same props as `growth-chart`, the weight tile reads "8.2 kg", "at 9 m",
"55th percentile"; the sparkline is named "Percentile over time: …, 55th"; every reading of every
measure is in a table for screen readers (visible with `showPercentileTable`).

### User Story 2 - Fit the summary to its place (P2)

A developer picks a framed card, plain tiles or an outline, and dense, without the content
changing; tiles go one, two or four to a row with the container's width.

### Edge Cases

- Below the lowest or above the highest curve: "Below 3rd percentile" / "Above 97th percentile"
  in the abnormal tone; outside the reference ages: "Outside the reference".
- One reading: "First measurement", no sparkline. A measure without readings keeps its tile with
  "No measurements yet"; no readings at all shows the empty message; `loading` shows skeleton tiles.

## Requirements

- **FR-001** Same props and `GrowthReference`/`GrowthMeasurement` data as `growth-chart`; the
  percentile comes from the base's `percentilePosition`, not a copy.
- **FR-002** Percentile and change always in words; tone and arrows are extra cues only.
- **FR-003** `variant` (default/plain/outline) from exported `growthChartCompactVariants`,
  `dense`, `data-variant` on the root; variants change the frame only.
- **FR-004** `measure` puts that tile first; `onSelect` adds a "View" button per tile that hands
  back the latest reading; `height` sets the sparkline height.
- **FR-005** Docs: lives on the Growth Chart page (`designOf: 'growth-chart'`, design "Compact").

## Success Criteria

- **SC-001** At 1100 px three measures fit in one row of tiles.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base chart keeps its look; it is labelled design "Chart".
