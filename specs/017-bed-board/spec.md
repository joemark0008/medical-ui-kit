# Feature Specification: Bed Board

**Feature Branch**: `017-bed-board` | **Created**: 2026-12-12 | **Status**: Implemented

**Input**: ROADMAP.md phase 3, row 1: "bed-board (workflow): a unit's beds as a grid grouped by
bay: bed label, status (occupied/empty/cleaning/blocked/reserved) as icon + word, patient
identity, triage badge, length of stay; counts; selectable. Shared type `Bed`."

## User Scenarios & Testing

### User Story 1 - See the unit at a glance (P1)

A charge nurse or bed manager looks at the board to see which beds are free, which are being
cleaned or blocked, and who is in each occupied bed, grouped the way the ward is laid out.

**Acceptance Scenarios**:

1. **Given** beds with bays, **When** the board renders, **Then** there is one labelled group
   per bay in first-seen order (or the given `bays` order) and beds without a bay are listed
   under the board title.
2. **Given** each status, **When** a tile renders, **Then** it shows the status as an icon and
   a word; a bed with a patient and no status reads "Occupied", one without reads "Empty".
3. **Given** an occupied bed, **When** the tile renders, **Then** it shows the patient's name,
   sex letter and age, MRN, a dense triage badge when a level is given, the length of stay in
   words and the flags.
4. **Given** the beds, **When** the header renders, **Then** it counts beds per status.

### User Story 2 - Act on a bed (P2)

1. **Given** `onSelect`, **When** a tile is clicked or activated with Enter, **Then** the
   handler receives that bed.
2. **Given** `actions`, **When** the header renders, **Then** they appear at its end.

### User Story 3 - Fit the board on a wall, a page and a card (P2)

1. **Given** each variant, **When** the board renders, **Then** tiles and words are identical
   and the root reports the look.
2. **Given** dense, **When** tiles render, **Then** they are smaller with a one-line patient and
   without MRN, flags and notes.
3. **Given** `loading`, **Then** placeholder tiles and `aria-busy`; **Given** no beds, **Then**
   "No beds".

### Edge Cases

- A malformed date of birth shows no age rather than "NaN".
- A length of stay under an hour reads "<1 h"; a future admission time also reads "<1 h".
- The board never infers a status from the clock: cleaning, blocked and reserved come from the
  record.

## Requirements

- **FR-001**: `medkit-utils` exports `Bed`, `BedStatus`, `bedStatuses`, `bedStatusLabel`,
  `bedStatusOf`, `groupBeds`, `summarizeBeds` and `formatLengthOfStay`, with tests.
- **FR-002**: Tiles are grouped by bay as labelled lists; beds without a bay are listed under
  the title; `bays` fixes the order of the named bays.
- **FR-003**: Every status is shown as an icon and a word; the empty status uses the normal
  tone; colour is never the only cue.
- **FR-004**: An occupied tile shows name, sex letter and age (from `now`), MRN, the dense
  `TriageBadge`, the length of stay ("Length of stay" for assistive technology, "LOS" visibly)
  and flags as outline badges; the note is shown under the tile.
- **FR-005**: The header shows a title (default "Beds"), the counts per status, and `actions`.
- **FR-006**: `variant` (`default`, `plain`, `outline`) from `bedBoardVariants` and `dense`;
  `data-variant` and `data-dense` on the root; variants change the frame only.
- **FR-007**: `onSelect` makes tiles buttons; `loading` shows placeholder tiles; an empty list
  reads "No beds".
- **FR-008**: The root is a region named by the title; groups are lists named by their bay
  heading; tiles are list items with `data-slot="bed-tile"` and `data-status`.
- **FR-009**: Fictional data; tests, registry entry, docs page, npm export, changeset, README
  row and roadmap status.

## Success Criteria

- **SC-001**: In a monochrome rendering every bed's status is readable from its word.
- **SC-002**: A screen-reader user hears the bay, the bed label, the status, the patient and
  the triage level for each tile.
- **SC-003**: Installing from the registry pulls in `triage-badge` automatically.

## Assumptions

- Bays are strings from the record; the board does not know the ward layout beyond grouping.
- Length of stay is presentation only, computed from `admittedAt` and `now`.
