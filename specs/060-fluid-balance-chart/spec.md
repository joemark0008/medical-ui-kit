# Feature Specification: Fluid Balance (chart)

**Feature**: `060-fluid-balance-chart` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - See the shape of the day's balance (P1)

A nurse or doctor reviewing a 24-hour intake and output chart wants the trend, not the rows:
intake per hour rises as a bar above zero, output falls below it, and a line shows the running
balance. The intake total, output total and the balance with its word ("positive", "negative",
"even") sit above the plot.

**Acceptance**: given the fluid-balance demo data, the summary reads "Intake total", "Output
total" and "Balance … positive"; the plot has one bar position per hour of the period, empty hours
included; a screen reader gets the same numbers in a table, one row per hour.

### User Story 2 - Same props as the table design (P2)

`groupBy="shift"` buckets by the `shifts` boundaries instead of by hour; `showTotalsByKind`,
`onAdd` (the shared add form), `actions`, `loading` and `emptyMessage` work as in `fluid-balance`.

### Edge Cases

- No entries: the summary shows zeros and the empty message; no plot.
- Entries outside the period are left out. `onSelect` is accepted but unused (no entry rows).

## Requirements

- **FR-001** Same `FluidBalanceProps` and `FluidEntry` records as `fluid-balance`.
- **FR-002** The balance is always given as a signed number and a word; colours are extra cues.
- **FR-003** Built on the shadcn `chart` primitive (Recharts): bars, running-balance line, legend, tooltip.
- **FR-004** An sr-only table: period, intake, output, net and running balance with its word.
- **FR-005** `variant` (default/plain/striped) from exported `fluidBalanceChartVariants`, `dense`.
- **FR-006** Docs: on the Fluid Balance page (`designOf: 'fluid-balance'`, design "Chart").

## Success Criteria

- **SC-001** At 360 px the summary wraps and the plot keeps its full width.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base table design is labelled design "Table".
