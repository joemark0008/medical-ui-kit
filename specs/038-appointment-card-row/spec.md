# Feature Specification: Appointment Card (row)

**Feature**: `038-appointment-card-row` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Scan a dense worklist by time (P1)

A clinic nurse scrolls a day's worklist. Each appointment is one ticket-like row: a bold time
column on the left (start, end, duration) and, to the right on one line, the patient with the
triage badge, type, modality, location, provider and reason, then the status word.

**Acceptance**: a 08:30–09:00 confirmed video follow-up shows "08:30" as the heading, "09:00" and
"30 min" under it, the details labelled for screen readers and the badge "Confirmed".

### User Story 2 - Fit the row to the list (P2)

A developer picks a framed ticket, a plain ruled row or an outline, and dense, without the
content changing; on a narrow container the details wrap beside the time column.

### Edge Cases

- No end: only the start shows. A malformed start shows raw, never "Invalid Date".
- An end on another day keeps its date. Hidden patient: the row is named by its type.
- Loading shows placeholders and `aria-busy`.

## Requirements

- **FR-001** Same `Appointment` record and props as `appointment-card`; no reshaping.
- **FR-002** Status is the record's word, with tone as an extra cue only.
- **FR-003** `variant` (default/plain/outline) from exported `appointmentCardRowVariants`, `dense`
  (drops reason and note), `data-variant` on the root.
- **FR-004** `onSelect` (click, Enter, Space), `actions` (do not select), `hidePatient`,
  `timeZone`, `loading`; the rest forwarded to the root `section`.
- **FR-005** Docs: on the Appointment Card page (`designOf: 'appointment-card'`, design "Row").

## Success Criteria

- **SC-001** At 900 px a row with all facts reads on one line beside the time column.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base card keeps its look; it is labelled design "Card".
