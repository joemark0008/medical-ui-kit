# Feature Specification: Immunization List (grid)

**Feature**: `041-immunization-list-grid` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Read the record like a printed vaccination card (P1)

A nurse at a school or travel clinic sees one row per vaccine and one column per dose (Dose 1,
Dose 2, Dose 3, Booster). Each cell holds the date given, or the record's own word with its date
(Due, Overdue, Refused, Contraindicated, Not given), so gaps in a series stand out at a glance.

**Acceptance**: given Hepatitis B doses 1-3, MMR dose 1 and an overdue dose 2, a refused flu
season and a Tdap booster due, the grid shows columns Vaccine, Dose 1-3, Booster; the MMR Dose 2
cell reads "Overdue" with its due date; the Tdap Booster cell reads "Due 15 Jan 2027".

### User Story 2 - Fit the grid to its place (P2)

A developer picks a framed card, a plain grid or a ruled ledger, and dense, without the content
changing; on a narrow container the table scrolls sideways.

### Edge Cases

- Doses without a series fill the vaccine's first free column; "Booster" labels go to the
  Booster column; free labels ("2025–26 season") show under the date.
- A cell past the vaccine's series size reads "Not part of the series" to screen readers;
  an empty cell inside it reads "No record".
- `status="none"` / `"unknown"` and loading behave as in the list.

## Requirements

- **FR-001** Same `Immunization[]` as `immunization-list`; no reshaping.
- **FR-002** Every status is a word in the cell (given dates carry a spoken "Given"); tone and
  icon are extra cues; the grid never computes overdue.
- **FR-003** `variant` (default/plain/ledger) from exported `immunizationListGridVariants`,
  `dense`, `data-variant` on the root.
- **FR-004** `onSelect` makes each dose a button named "<vaccine>, <column>: <status text>".
- **FR-005** Docs: lives on the Immunization List page (`designOf: 'immunization-list'`, "Grid").

## Success Criteria

- **SC-001** Every look passes the same content tests.
- **SC-002** A four-vaccine record reads as one table without vertical scrolling at 1100 px.

## Assumptions

- The base list keeps its look; it is labelled design "List".
