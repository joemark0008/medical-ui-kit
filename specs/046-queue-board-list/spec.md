# Feature Specification: Queue Board (list)

**Feature**: `046-queue-board-list` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Follow the queue from the reception desk (P1)

A receptionist's monitor shows a compact table of stations: station, the ticket now being served,
its status and its lane in words. Below it, the waiting tickets in issue order with their position
and lane, and the waiting count next to the title. Numbers only, never names.

**Acceptance**: Counter 1 reads "A-042 · Now serving · No lane" (lane as "—" visually), Counter 2
"B-007 · In progress · PWD"; the waiting table lists "1 A-043 Senior", "2 A-044"; the header says
"2 waiting".

### User Story 2 - Hear the calls (P1)

The now-serving block is a polite, atomic live region, as on the wall display, so a screen reader
user at the desk hears a new call without losing focus.

### User Story 3 - Fit the list to its place (P2)

Framed, plain or outline look, and dense, without the content changing. Finished (done, skipped)
tickets on request.

### Edge Cases

- A listed station without a call reads "No ticket is being called"; a call at an unlisted
  station is still shown. Nobody waiting: "Nobody is waiting". No calls: "No ticket is being
  called".

## Requirements

- **FR-001** Same props as `queue-board` (`QueueTicket[]`, `stations`, `showDone`, `title`); the
  words come from `queueBoardLabel` and `queueStatusLabel`.
- **FR-002** Status and lane in words, never colour alone.
- **FR-003** `variant` (default/plain/outline) from exported `queueBoardListVariants`, `dense`,
  `data-variant` on the root.
- **FR-004** Semantics: `section` regions per block, `table`s named by their headings, station and
  ticket numbers as row headers.
- **FR-005** Docs: lives on the Queue Board page (`designOf: 'queue-board'`, design "List").

## Success Criteria

- **SC-001** At 384 px the station table fits four columns without cutting a word.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base wall display keeps its look; it is labelled design "Display". The base has no loading
  state, so neither does this design.
