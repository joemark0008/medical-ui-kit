# Feature Specification: Bed Board (table)

**Feature**: `045-bed-board-table` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Scan the unit from a nurse station (P1)

A nurse at a desktop station sees every bed as one table row, grouped under bay row headers that
carry their own counts ("Bay A · 1 occupied · 1 empty"). Each row reads bed, status as an icon and
a word, the patient with sex and age (and MRN), triage, length of stay, flags and note.

**Acceptance**: for a fixed clock, bed A1 reads "Occupied", "Maria Clara Santos", "F 36 y",
"Triage level 2, Emergent", "3 d" and its flags; an empty bed reads "Empty" and "No patient" to
screen readers.

### User Story 2 - Open a bed (P1)

When `onSelect` is given, the bed label is a button ("Bed A1") that reports the bed, from the
mouse or the keyboard.

### User Story 3 - Fit the table to its place (P2)

Framed, plain or striped look, and dense (tighter rows, patient on one line without MRN), without
the columns changing.

### Edge Cases

- Beds without a bay sit under "Other beds" (no group header when no bed has a bay).
- No beds: "No beds". Loading: placeholder rows and `aria-busy`.
- Long notes and flags wrap, never cut off. Narrow containers scroll sideways.

## Requirements

- **FR-001** Same props as `bed-board` (`Bed[]`, `bays`, `now`, `onSelect`, `title`, `actions`,
  `loading`, `loadingTiles`).
- **FR-002** Status icon, tone and word, sex letters and the summary line come from `bed-board`;
  status never by colour alone.
- **FR-003** `variant` (default/plain/striped) from exported `bedBoardTableVariants`, `dense`,
  `data-variant` on the root.
- **FR-004** Semantics: a `table` named by the title, `th scope="col"`, bays as
  `th scope="rowgroup"` in their own `tbody`, the bed label as `th scope="row"`.
- **FR-005** Docs: lives on the Bed Board page (`designOf: 'bed-board'`, design "Table").

## Success Criteria

- **SC-001** At 1100 px a ten-bed ward fits without sideways scroll.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base board keeps its look; it is labelled design "Grid".
