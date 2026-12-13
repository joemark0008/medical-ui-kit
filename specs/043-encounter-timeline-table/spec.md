# Feature Specification: Encounter Timeline (table)

**Feature**: `043-encounter-timeline-table` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Review a patient's history as an audit table (P1)

A coder, auditor or reviewing clinician scans many events quickly: one ruled row per event with
the time, the kind (icon and word), the title, the clinician and location, and the status in
words, grouped under a row header per day, newest first like the timeline (or oldest first).

**Acceptance**: given events on two days and one undated event, the table shows columns Time,
Kind, Event, Clinician / location, Status; day row headers "11 Dec 2026", "10 Dec 2026", "Date
unknown" in that order; a flagged event reads "Needs attention"; a cancelled row is muted and
says "Cancelled".

### User Story 2 - Fit the table to its place (P2)

A developer picks a framed, plain or striped table and dense rows, filters kinds and caps rows
behind "Show N more", without the content changing; on narrow containers the table scrolls.

### Edge Cases

- A malformed `at` shows the raw value in the time cell and lands in "Date unknown".
- No clinician and no location, or no status: an em dash with a spoken "Not recorded" / "No status".
- Empty record, no filter match and loading behave as in the timeline.

## Requirements

- **FR-001** Same `Encounter[]` and props as `encounter-timeline` (order, timeZone, filter, max,
  onSelect, title, actions, emptyMessage, loading).
- **FR-002** Kind, status and flag are words; icon and tone are extra cues.
- **FR-003** `variant` (default/plain/striped) from exported `encounterTimelineTableVariants`,
  `dense`, `data-variant` on the root.
- **FR-004** `onSelect` makes each title a button that reports its encounter.
- **FR-005** Docs: lives on the Encounter Timeline page (`designOf: 'encounter-timeline'`, "Table").

## Success Criteria

- **SC-001** Every look passes the same content tests.
- **SC-002** Twenty events fit one screen at 1100 px in dense mode.

## Assumptions

- The base timeline keeps its look; it is labelled design "Timeline".
