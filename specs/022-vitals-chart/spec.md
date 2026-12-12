# Feature Specification: Vitals Chart

**Feature Branch**: `022-vitals-chart` | **Created**: 2026-12-12 | **Status**: Implemented

**Input**: ROADMAP.md phase 3, row 6: "vitals-chart (clinical): trend of one vital over time on
the shadcn `chart` primitive: line with points, reference range band, critical bounds, flagged
points in words in the tooltip; period and `now`. Shared type `VitalRange` (vitals-card)."

## User Scenarios & Testing

### User Story 1 - See how a vital is trending (P1)

A clinician looks at a patient's heart rate over the last day: the line, where it sat inside
the reference range, where it crossed out, and the latest value with its assessment.

1. **Given** readings and a kind, **When** the chart renders, **Then** it draws a line with a
   point per reading in time order, the reference range as a band and the critical bounds as
   dashed lines, with the label, unit and range from the vitals-card definitions.
2. **Given** a reading outside the range, **Then** its point is drawn in the status colour and
   larger, and its word (Low, High, Critical high) is in the tooltip and the table.
3. **Given** readings, **Then** the header shows the latest value, its status word and the
   reference, and the figure's description reads the count, period, latest and reference.
4. **Given** the chart, **Then** a readings table (time, value, status word) is always present
   for screen readers and shown when `showTable` is set.

### User Story 2 - Chart a custom vital (P2)

1. **Given** a string kind with `label`, `unit`, `range` and `fractionDigits`, **Then** the chart
   uses them; a point's `status` overrides its assessment.

### User Story 3 - Fit a dashboard (P2)

Variants identical in content; dense shortens the plot and the header; `loading` placeholders;
"No readings" when empty; `actions` in the header.

### Edge Cases

- One reading still draws a point and a table row.
- Readings on the same day get time-only ticks; across days, dates.
- Blood pressure is out of scope for one chart: chart systolic and diastolic separately.

## Requirements

- **FR-001**: The item builds on the shadcn `chart` primitive (recharts) and the `vitals-card`
  definitions and assessment helpers; theme tokens only.
- **FR-002**: Root is a `figure` named by the title and described by a caption; the plot is
  `role="img"` with the same description; the table is named "<label> readings".
- **FR-003**: Points carry `data-slot="vitals-point"` and `data-status`; flagged points are
  larger; the figure carries `data-status` of the latest reading.
- **FR-004**: One y axis; the domain spans the readings and the reference bounds.
- **FR-005**: `variant` from `vitalsChartVariants`, `dense`, `timeZone`, `showTable`,
  `loading`, `title`, `actions`.
- **FR-006**: Fictional data; tests, registry entry, docs page, npm export, changeset, README
  row and roadmap status.

## Success Criteria

- **SC-001**: In a monochrome rendering flagged readings are identifiable from the larger point
  and the word in the table; a screen-reader user hears the summary and every reading.

## Assumptions

- Reference ranges are the vitals-card presentation defaults; the consumer validates them.
- No "period" control inside the item: the consumer passes the readings for the period and
  puts controls in `actions`.
