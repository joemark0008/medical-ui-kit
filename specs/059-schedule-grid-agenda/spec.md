# Feature Specification: Schedule Grid (agenda)

**Feature**: `059-schedule-grid-agenda` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Read the day as a list on a phone (P1)

A clinician or receptionist checks the clinic day on a phone or in a side panel. Instead of a
time grid with columns, appointments are listed under time-slot headings, one ruled row each:
time range, patient, visit type, column (clinician, room) with modality, and the status in words.

**Acceptance**: given the schedule-grid data, the 08:00–09:00 group lists two rows; a row reads
"08:30–09:00 · Maria Clara Santos · Follow-up · Dr. A. Reyes · In person · Confirmed". Cancelled
and no-show rows are muted and still say so. Appointments on other days are left out.

### User Story 2 - Group by column and act on rows (P2)

With `groupBy="resource"` the rows are grouped under each clinician or room instead. `onSelect`
makes rows buttons; `onSlotSelect` lists every slot and offers free ones as "Book <column> at
<time>" buttons; `now` puts a "Now <time>" marker before the next row.

### Edge Cases

- No end time: the row spans one slot. Malformed times are skipped like in the grid.
- Empty day: "No appointments on <date>" (or `emptyMessage`); loading shows placeholders and `aria-busy`.
- Long patient or room names wrap, never truncate.

## Requirements

- **FR-001** Same props and `Appointment`/`ScheduleResource` records as `schedule-grid`, plus `groupBy`.
- **FR-002** Status always in words; tone and the row rule are extra cues only.
- **FR-003** `variant` (default/plain/striped, same keys as the grid) from exported
  `scheduleGridAgendaVariants`, `dense`, `data-variant` on the root.
- **FR-004** Groups are `h4` headings with a `ul` named by them; rows stack below `@xl` container width.
- **FR-005** Docs: on the Schedule Grid page (`designOf: 'schedule-grid'`, design "Agenda").

## Success Criteria

- **SC-001** At 360 px no row scrolls sideways and no word is cut off.
- **SC-002** Every look passes the same content tests.

## Assumptions

- `slotMinutes` sets the group size here and defaults to 60; the base grid is labelled design "Grid".
