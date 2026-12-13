# Feature Specification: Opening Hours (compact)

**Feature**: `053-opening-hours-compact` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - See today's hours at a glance (P1)

A visitor on a clinic page sees today's hours in large type with the open-now line under them
("Open now · closes 12:00"), and the week as a small seven-day strip: the day initial and the
hours, or "Closed" in words.

**Acceptance**: on Monday 09:30 in Manila the block reads "Today · Monday", "08:00–12:00,
13:00–17:00" and "Open now · closes 12:00"; the strip has seven days, Monday marked as today,
Sunday "Closed".

### User Story 2 - Holidays and notes (P2)

Upcoming special hours ("Christmas Day, 25 Dec: Closed"), day notes ("Saturday: Walk-in only"),
the emergency line and the note sit below the strip. On a holiday the big line and the strip use
the exception.

### Edge Cases

- A whole-day range reads "Open 24 hours"; missing weekdays read "Closed".
- Times are in the record's time zone, as in `opening-hours`.

## Requirements

- **FR-001** Same `OpeningHours` record and props as `opening-hours`; status, time-zone logic and
  vocabulary reused from it (`OpeningHoursStatus`, `openingHoursLabel`, `formatExceptionDate`).
- **FR-002** Every day in the strip carries its full name and hours in words for screen readers;
  today has `aria-current="date"`.
- **FR-003** `variant` (default/outline/muted) from exported `openingHoursCompactVariants`, `dense`,
  `data-variant` on the root; variants change the surface only.
- **FR-004** Docs: lives on the Opening Hours page (`designOf: 'opening-hours'`, design "Compact").

## Success Criteria

- **SC-001** The strip fits seven days in a 384 px container without clipping.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base block keeps its look; it is labelled design "Table".
