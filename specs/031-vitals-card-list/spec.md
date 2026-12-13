# Feature Specification: Vitals Card (list design)

**Feature Branch**: `031-vitals-card-list`

**Created**: 2026-12-13

**Status**: Implemented

**Input**: "lets make another version of vitals card the existing one is good but we need to
create another design" → design chosen: **list rows**. A second **design** of `vitals-card`
(constitution "Designs", `ui-design` rule 11): `vitals-card-list`, the same `VitalReading[]`
data shown as one compact row per vital for sidebars and narrow panels.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Scan the latest vitals in a narrow panel (Priority: P1)

A nurse or clinician with a patient sidebar or a side panel next to the chart wants the latest
set of vitals as a compact list rather than the tile grid. Each vital is a single row that
reads left to right: label, value with unit, status word, a small reference-range bar, the
change from the previous reading, a sparkline when history is given, and the time taken. A
row out of range stands out by its word ("High", "Critical low") and a tinted row edge, never
by colour alone. The header says how many vitals are critical or out of range, like the tile
card does.

**Why this priority**: This is the reason for the design. The tile grid needs width; in a
280–360 px panel it shows one tile per row and takes a whole screen for six vitals. A list
row fits six vitals in about the height of two tiles.

**Independent Test**: Render six fictional readings (BP, HR, RR, temperature, SpO₂, glucose)
with one high and one critical value; check there is one row per reading in input order with
the label, value, unit, status word, change and time, and that the summary reads
"1 critical · 1 out of range".

**Acceptance Scenarios**:

1. **Given** readings with built-in kinds, **When** the list renders, **Then** each row shows
   the default label and unit for the kind, the value formatted with the kind's decimals
   (temperature 37.2, BP 128/82), and rows keep input order.
2. **Given** a reading with `previous`, **When** its row renders, **Then** the signed change
   ("+4", "−0.3", "+6/−2" for BP) is shown with the hidden prefix "Change".
3. **Given** a reading above its high bound, **When** its row renders, **Then** the word
   "High" is in the abnormal tone and the row carries `data-status="abnormal"`; a critical
   reading reads "Critical high"/"Critical low" in the critical tone with a soft critical
   surface; a normal reading reads "Normal"; a reading without a range shows no word.
4. **Given** a reading with a numeric range, **When** its row renders, **Then** a range bar
   (normal band + marker) is shown with an accessible name naming the value and reference;
   a BP reading shows the systolic and diastolic bars stacked.
5. **Given** a numeric reading with `history` of two or more values, **When** its row
   renders, **Then** a sparkline is shown; BP never shows one.
6. **Given** `takenAt` on the card, **When** it renders, **Then** the header reads
   "Taken <date, time>" in the given time zone; a per-reading `takenAt` shows in the row.

---

### User Story 2 - Same API as the tile card, swap designs freely (Priority: P1)

A developer already using `VitalsCard` swaps to `VitalsCardList` by changing the component
name: `vitals`, `title`, `takenAt`, `actions`, `definitions`, `loading`, `loadingTiles`
(rows), `emptyMessage`, `timeZone` behave the same, and the status logic, reference defaults
and overrides are the same functions, so both designs always agree on what is high or low.

**Independent Test**: Render both designs with the same props, including a paediatric
`definitions` override; check each reading gets the same status word in both.

**Acceptance Scenarios**:

1. **Given** `definitions` overriding heart-rate ranges, **When** the list renders, **Then**
   the row's status and reference follow the override.
2. **Given** `loading`, **When** it renders, **Then** the card is `aria-busy` and shows
   `loadingTiles` skeleton rows; **given** no vitals, **Then** the empty message shows.
3. **Given** `actions`, **When** it renders, **Then** they sit at the end of the header.

---

### User Story 3 - Fit the host screen: looks and density (Priority: P2)

The list takes `variant` (`default` = house card look, `flush` = no card chrome for embedding
in an existing panel or sidebar) and `dense` (tighter rows, smaller value, no sparkline
column) without changing content or behaviour. On a very narrow container the row wraps:
value and status stay on the first line, the bar and time go to a second line.

**Independent Test**: Render each variant and dense; check `data-variant` and `data-dense` on
the root and that the same rows, words and values are present.

### Edge Cases

- Custom kind (`kind: 'capRefill'`) with its own `label`, `unit` and `range` → shown like a
  built-in.
- `status` given on a reading → overrides the assessment; no flag direction.
- `previous` of the wrong shape (BP vs number) → no change shown.
- History with fewer than two values → no sparkline.
- Range with only a low bound (SpO₂) or only a high bound (pain) → bar and "≥ 95"/"≤ 3"
  reference still render.
- All readings normal → summary "All within range"; no readings with a range → no summary.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The item MUST render one row per reading in input order, as a description list
  (term = label; details = value, status, bar, change, time).
- **FR-002**: Each row MUST show label, value, unit, and, when available, status word,
  reference-range bar(s), signed change, sparkline (non-BP, ≥ 2 values) and time taken.
- **FR-003**: Status MUST be computed with the same assessment and defaults as `vitals-card`
  (no second copy of the logic) and honour per-card `definitions` and per-reading
  `range`/`status`.
- **FR-004**: Abnormal and critical rows MUST be distinguishable without colour: every
  out-of-range row carries its status word ("High", "Critical low"), which screen readers
  read with the row.
- **FR-005**: The header MUST show title, optional "Taken …" line, the summary line and
  optional actions, as in `vitals-card`.
- **FR-006**: The item MUST support `loading` (skeleton rows, `aria-busy`) and an empty
  message.
- **FR-007**: The item MUST take `variant` from an exported `vitalsCardListVariants` cva map
  (`default`, `flush`) with `data-variant` on the root, and a `dense` boolean with
  `data-dense`; neither changes structure or behaviour.
- **FR-008**: Rows MUST reflow on narrow containers (container query) without horizontal
  scrolling at 280 px.
- **FR-009**: The item MUST ship with tests, a `registry.json` entry depending on
  `@medkit/vitals-card`, a docs manifest entry with `designOf: 'vitals-card'`, a demo with
  fictional data, an export in the npm package and a changeset.

### Key Entities

- **VitalReading** (from `vitals-card`, unchanged): kind, value (number or systolic/diastolic),
  label, unit, takenAt, range, status, previous, history.
- **VitalDefinition** overrides (from `vitals-card`, unchanged).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: Six vitals fit in at most 300 px of height in the default look and 220 px dense,
  at 320 px width.
- **SC-002**: For any props, both designs give every reading the same status word (shared
  test).
- **SC-003**: Every status is identifiable with colour removed (words present in all cases).
- **SC-004**: Switching from the tile card needs only the component name changed.

## Assumptions

- The record types and helpers stay in `vitals-card` (as `vitals-chart` and `vitals-entry`
  already depend on it); moving them to `medkit-utils` is out of scope.
- No selection/click behaviour on rows; `vitals-card` has none either.
- Two looks (`default`, `flush`) are enough; more can be added later without API change.
- Reference values remain presentation defaults the consumer validates (constitution IV).
