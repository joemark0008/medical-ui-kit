# Feature Specification: Stat Card redesign (meter) and Stat Card Strip

**Feature Branch**: `032-stat-card-meter`

**Created**: 2026-12-13

**Status**: Implemented

**Input**: "next is stat-card its too generic design change it and create another version of
design" → chosen: restyle the base `stat-card` as a **clinical meter**, and add a second design
**`stat-card-strip`** (several stats in one ruled band), on the same `Stat` record.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Read a figure against its target or capacity (Priority: P1)

A charge nurse or ED lead looks at a dashboard tile and needs to know not only "24 patients"
but "24 of 28 beds" or "42 min against a 30 min target". The tile shows the label and the
tone as a word on top, the figure large with its unit, the change as a small signed chip with
its period, and, when the stat has a capacity (`max`) or a `target`, a thin meter under the
figure: filled to the value in the tone colour, the target as a labelled tick, the capacity at
the right end. Out-of-target tiles carry a top rule in the tone colour, like the vitals tiles.

**Independent Test**: Render "Patients on the ward 24, max 28" and "Mean ED wait 42 min,
target 30, tone critical"; check a meter named "Patients on the ward: 24 of 28" with value 24
and max 28, a "Target 30" label on the second, the word "Critical", and the chip "+6 min vs
last week".

**Acceptance Scenarios**:

1. **Given** a numeric value and `max`, **Then** a meter shows the value against 0–max with
   "of 28 <unit>" at its end.
2. **Given** `target` (with or without `max`), **Then** a tick and "Target 30" mark it; without
   `max` the scale runs to 1.25 × the larger of value and target.
3. **Given** a string value or neither `max` nor `target`, **Then** no meter is shown.
4. **Given** `tone`, **Then** the word (Normal / Attention / Critical) shows with a dot, never
   colour alone; abnormal/critical tiles get a top rule in the tone colour.
5. The existing behaviour stays: `onSelect` makes the tile a button (click, Enter, Space),
   `loading` shows placeholders, `variant` (default/plain/outline) and `dense`.

### User Story 2 - A row of KPIs as one band (Priority: P1)

A dashboard header shows four to six figures. Instead of separate tiles, `stat-card-strip`
puts them in one card divided by hairline rules: one column per stat on wide containers,
two columns on narrow ones, three from medium. Each cell has the same content as the tile
(label, tone word, figure, delta chip, meter, hint). Cells can be selected (the label becomes
a button covering the cell) and the selected cell is marked.

**Independent Test**: Render four stats in a strip; check one list with four items in order,
each with its figure, tone word and meter; click one label and check `onSelect` gets that
stat and `selectedId` marks it current.

### User Story 3 - Looks and density (Priority: P2)

The strip takes `variant` (`default` framed card, `plain` no chrome) and `dense`; the tile
keeps its variants. Neither changes content or behaviour.

### Edge Cases

- Value above `max` → meter full, text still says "31 of 28".
- `max` of 0 or negative → no meter.
- `delta` 0 → chip says "0" with the "no change" word for screen readers.
- Empty `stats` in the strip → empty message; `loading` → placeholder cells.

## Requirements _(mandatory)_

- **FR-001**: `Stat` gains optional `max` (capacity) and `target` (goal); existing records render
  unchanged apart from the new look.
- **FR-002**: The meter is exposed as `role="meter"` with min, max, value and a text value
  ("24 of 28 beds; target 26"). The target and capacity labels are visible text.
- **FR-003**: Tone always has a word; trend always has a word for screen readers.
- **FR-004**: `stat-card-strip` reuses the tile's parts (meter, delta chip, tone word) from
  `stat-card`; no second copy.
- **FR-005**: The strip renders a list (`ul`/`li`) with an accessible name (`label`, default
  "Key figures"); selection via a button per cell; `selectedId` sets `aria-current`.
- **FR-006**: Both items take `variant` from exported cva maps (`statCardVariants`,
  `statCardStripVariants`) with `data-variant`, and `dense`.
- **FR-007**: Tests, registry entry, docs (strip `designOf: 'stat-card'`), demo with fictional
  data, npm export, changeset.

## Success Criteria _(mandatory)_

- **SC-001**: A reader can tell value vs capacity/target from the tile alone, without the docs.
- **SC-002**: Every tone and trend is identifiable with colour removed.
- **SC-003**: Four stats fit one 1100 px-wide band of at most 150 px height (default look).

## Assumptions

- "Lower is better" stats (waits) express goodness through `tone`/`trend`, not the meter.
- The tile's visual change is a minor release with a changelog note (constitution I).
