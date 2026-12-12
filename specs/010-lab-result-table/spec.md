# Feature Specification: Lab Result Table

**Feature Branch**: `010-lab-result-table`

**Created**: 2026-12-12

**Status**: Implemented

**Input**: ROADMAP.md phase 2, row 4: "lab-result-table (clinical): results by panel: test,
value, unit, reference range, flag (low/high/critical) in words, collected at; abnormal rows
readable without colour; sortable; row select. Shared types `LabResult` in `medkit-utils`."
Built like `patient-table` (a sortable table with `variant`, `dense`, selection, loading and
empty states) with the reference-range and flag words of `vitals-card`.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Review results by panel (Priority: P1)

A clinician on a results-review screen wants the latest laboratory results the way the lab
reports them: grouped by panel ("Complete blood count", "Basic metabolic panel"), each panel
headed by its name, when the specimen was collected and, when known, the specimen and the
reporting lab. Under each heading, one row per test shows the test name (with its short code
when the record has one), the value with its unit, the reference range as text, the flag as a
word, and when the result was collected.

**Why this priority**: reading results is the whole purpose of the screen; a table that hides
the panel, the unit or the range makes every value ambiguous.

**Independent Test**: render two fictional panels of about ten results; check the panel heading
rows carry the panel name, collected time, specimen and lab; that each result row shows test,
code, value, unit, range text, flag word and collected time; that numeric values are right
aligned and non-numeric values ("Positive", "See note") appear verbatim.

**Acceptance Scenarios**:

1. **Given** results from two panels, **When** the table renders with the default grouping,
   **Then** each panel appears once as a heading row, in the order the panels first appear in
   the input, followed by its results.
2. **Given** a panel whose first result has `collectedAt`, `specimen` and `lab`, **When** its
   heading renders, **Then** it reads the panel name, "Collected 12 Dec 2026, 08:30", the
   specimen and the lab; missing facts are left out, not shown as blanks.
3. **Given** a result with a numeric value and a unit, **When** its row renders, **Then** the
   value is right aligned in tabular numerals with the unit beside it in muted text.
4. **Given** a result whose value is a string, **When** its row renders, **Then** the string is
   shown verbatim, left aligned, with no unit.
5. **Given** a result with `range: { low: 4, high: 10 }`, **When** its row renders, **Then** the
   reference reads "4–10"; with `range: { text: '< 200' }` it reads "< 200" verbatim; with only
   `low` it reads "≥ 4"; with only `high` it reads "≤ 10"; without a range the cell is blank
   with a muted dash.
6. **Given** a result with `code`, **When** its row renders, **Then** the code is shown
   verbatim in muted monospace beside the test name and never interpreted.
7. **Given** `groupBy="none"`, **When** the table renders, **Then** there are no heading rows
   and the results are one list in input (or sorted) order.

---

### User Story 2 - See abnormal and critical results without colour (Priority: P1)

The reviewer must spot every abnormal and critical result at a glance, on any screen and with
any vision. The flag is the record's own (the lab's or the consumer's rules), never computed by
the table. Low, high and non-numeric abnormal results read as words in the abnormal tone;
critical results read as "Critical low" / "Critical high" in the critical tone with an icon and
a row tint, and assistive technology hears that the row is a critical result.

**Why this priority**: the constitution forbids colour-only status and clinical inference by
the item; a results table that computes its own flags or that shows red alone fails both.

**Independent Test**: render results carrying every flag; check the words, the tones, the icon
on critical rows, the row description for critical rows, and that a result with a value outside
its range but no `flag` is shown without any flag.

**Acceptance Scenarios**:

1. **Given** `flag: 'normal'`, **When** the row renders, **Then** the flag cell reads "Normal"
   in muted text.
2. **Given** `flag: 'low'` or `'high'`, **When** the row renders, **Then** the flag cell reads
   "Low" / "High" in the abnormal tone; `'abnormal'` reads "Abnormal" in the abnormal tone.
3. **Given** `flag: 'critical-low'` or `'critical-high'`, **When** the row renders, **Then** the
   flag cell reads "Critical low" / "Critical high" in the critical tone with an icon, the row is
   tinted, the test name is bold, and the row is described to assistive technology as a
   critical result.
4. **Given** a numeric value outside its range and no `flag`, **When** the row renders,
   **Then** no flag word is shown: the table never computes a flag.
5. **Given** the shared helper `flagLabResult(value, range)`, **When** a consumer calls it
   with a numeric value and numeric bounds, **Then** it returns `low`, `high` or `normal`; with
   a string value or a range without numeric bounds it returns nothing, so the consumer decides.

---

### User Story 3 - Understand status, notes and change (Priority: P2)

Beyond the value, the reviewer wants to know whether a result is final, what the lab noted, and
how it moved since the previous result. A result that is preliminary, corrected or cancelled
says so in a word next to the test name; a note sits under the test name; a previous value
shows as a signed change beside the value, like the vitals card. The dense mode keeps one line
per row and drops the note and the resulted time.

**Independent Test**: render a preliminary, a corrected and a cancelled result with notes and
previous values; check the words, the note, the signed change, and that dense mode drops the
note while keeping the status word and change.

**Acceptance Scenarios**:

1. **Given** `status: 'preliminary'` / `'corrected'` / `'cancelled'`, **When** the row
   renders, **Then** the word "Preliminary" / "Corrected" / "Cancelled" appears beside the test
   name; `'final'` or no status shows no word.
2. **Given** `status: 'cancelled'`, **When** the row renders, **Then** the row reads in muted
   text, never struck through, and no flag word is shown even if one is given.
3. **Given** `previous: 12.4` with `value: 13.2`, **When** the row renders, **Then** "+0.8"
   appears beside the value, labelled as the change; an equal value reads "±0"; a decrease
   reads with a minus sign; a string value or previous shows no change.
4. **Given** `note`, **When** the row renders, **Then** the note appears under the test name;
   in dense mode it is omitted.
5. **Given** `resultedAt`, **When** the row renders, **Then** "Resulted <time>" appears under
   the collected time; in dense mode it is omitted.

---

### User Story 4 - Sort, select and fit the table in (Priority: P2)

The reviewer sorts by test name, value or collected time inside each panel, selects a row to
open the result (by mouse or keyboard), and the consumer fits the table as a framed card, a
plain embed, zebra rows or a ruled grid, dense or not, with a caption, a loading state and an
empty message.

**Independent Test**: click the "Test" header and check the rows reorder inside each panel and
the header announces the sort; render with `onSelect` and check click, Enter and Space report
the result and `selectedId` marks the row; render each variant with the same data and check the
columns and words are identical.

**Acceptance Scenarios**:

1. **Given** `sortable` (default), **When** the user activates the Test, Value or Collected
   header, **Then** the rows reorder within each panel (panels keep their order), the header
   announces ascending, a second activation reverses it, and `onSortChange` reports the sort.
2. **Given** a sort by value, **When** the rows contain string values, **Then** string values
   come after numeric ones in both directions.
3. **Given** `sortable={false}`, **When** the table renders, **Then** headers are plain text
   and rows keep the input order.
4. **Given** `onSelect`, **When** a row is clicked or focused and Enter or Space is pressed,
   **Then** the handler receives that result; `selectedId` marks the matching row selected;
   heading rows are never selectable.
5. **Given** each of `default`, `plain`, `striped`, `grid`, **When** the table renders,
   **Then** the column headers, rows, words and accessible names are identical and the root
   reports the active variant.
6. **Given** `loading`, **When** the table renders, **Then** placeholder rows show, the table
   is marked busy and no result text appears; **Given** no results and not loading, **Then**
   one row reads "No results" (or `emptyMessage`).
7. **Given** `timeZone`, **When** times render, **Then** they are formatted in that zone so
   the output is stable in tests and snapshots.

---

### Edge Cases

- A result without `panel` under `groupBy="panel"` is listed under a final "Other results"
  heading, after the named panels.
- Results within one panel may carry different `collectedAt` values: the heading shows the
  first result's collected time (in input order), each row still shows its own.
- A heading shows the specimen and lab of the first result in the panel that has them.
- A value of `0` is numeric and right aligned; an empty string value is shown as a muted dash.
- `range.text` wins over numeric bounds in the reference text; numeric bounds are still what
  `flagLabResult` uses.
- `flagLabResult` treats a value equal to a bound as normal (inclusive bounds).
- Sorting with `groupBy="none"` sorts the whole list; with `groupBy="panel"` it sorts inside
  each panel and keeps the panel order.
- Results without `collectedAt` sort last in both directions on the Collected column.
- A cancelled result keeps its value visible (verbatim, muted) so the record stays readable.
- `dense` keeps the flag word, the status word and the change; it drops the note and the
  resulted time.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The shared utilities MUST export a `LabResult` record (id, test, code, value as
  number or string, unit, range `{ low, high, text }`, flag, status, collectedAt, resultedAt,
  previous as number or string, note, panel, specimen, lab), a `LabFlag` type (`normal`, `low`,
  `high`, `critical-low`, `critical-high`, `abnormal`), an editable `labFlagLabel` word table, a
  `labFlagStatus` tone table (flag → `normal` | `abnormal` | `critical`), a `LabResultStatus`
  type (`final`, `preliminary`, `corrected`, `cancelled`), an editable `labResultStatusLabel`
  word table, a `LabRange` type, `formatLabRange(range)` and `flagLabResult(value, range)`,
  each with tests.
- **FR-002**: `formatLabRange` MUST return the `text` verbatim when given, otherwise
  "low–high", "≥ low" or "≤ high" from the numeric bounds, and `null` with no range or no
  bounds.
- **FR-003**: `flagLabResult` MUST return `low` when the numeric value is below `low`, `high`
  when above `high`, `normal` when within the inclusive bounds, and `undefined` when the value
  is a string or the range has no numeric bound. It MUST never be called by the table itself.
- **FR-004**: The item MUST render a table with the columns Test, Value, Reference, Flag and
  Collected, in that order, in every variant and grouping.
- **FR-005**: With `groupBy="panel"` (default) the item MUST render one heading row per panel
  in order of first appearance, spanning all columns, showing the panel name and, when present
  on the first result of the panel that has them, "Collected <time>", the specimen and the lab;
  results without a panel go under "Other results" last. With `groupBy="none"` no heading rows
  are rendered.
- **FR-006**: Each result row MUST show the test name, the code verbatim in muted monospace
  when present, the status word when the status is not `final`, the value (numeric: right
  aligned in tabular numerals, formatted with up to three fraction digits as given; string:
  verbatim, left aligned), the unit in muted text after a numeric value, the signed change from
  `previous` when both are numeric, the reference text, the flag word and the collected time.
- **FR-007**: The flag word MUST come from `labFlagLabel[result.flag]`; the tone from
  `labFlagStatus`: `normal` muted, `abnormal` tone for `low`, `high` and `abnormal`, `critical`
  tone with an icon for `critical-low` and `critical-high`. A missing flag renders a muted dash
  and no word. The item MUST NOT derive a flag from the value and the range.
- **FR-008**: Critical rows MUST carry a row tint, a bold test name, a `data-flag` attribute
  and an `aria-describedby` reference to hidden text reading "Critical result", so the row is
  identifiable without colour.
- **FR-009**: Cancelled rows MUST read in muted text, never struck through, and MUST show no
  flag word.
- **FR-010**: The note (not dense) MUST appear under the test name; `resultedAt` (not dense)
  MUST appear as "Resulted <time>" under the collected time.
- **FR-011**: `sortable` (default true) MUST make the Test, Value and Collected headers sort
  buttons with `aria-sort`, toggling direction on repeat; sorting MUST stay within each panel
  under `groupBy="panel"`; string values and missing collected times sort last in both
  directions; `defaultSort` seeds the sort and `onSortChange` reports changes. A
  `sortLabResults(results, sort)` helper MUST be exported.
- **FR-012**: `onSelect` MUST make result rows interactive (click, Enter, Space) with
  `aria-selected` and `tabIndex`; `selectedId` marks the selected row; heading rows are never
  interactive.
- **FR-013**: `loading` MUST render `loadingRows` (default 5) placeholder rows and mark the
  root busy; with no results and not loading one full-width row MUST show `emptyMessage`
  (default "No results").
- **FR-014**: `variant` (`default`, `plain`, `striped`, `grid`) MUST come from an exported
  `labResultTableVariants` map; `dense` MUST be a separate boolean; the root MUST carry
  `data-slot="lab-result-table"`, `data-variant` and `data-dense`; variants MUST NOT change
  columns, words or behaviour.
- **FR-015**: Times MUST go through the shared `formatDateTime` with the `timeZone` prop so
  output is stable in tests; `caption` MUST render a table caption.
- **FR-016**: `className` MUST be merged and other props forwarded to the root wrapper.
- **FR-017**: Demo data MUST be fictional. The item ships with tests, a registry entry, a docs
  page with a demo, an npm export, a changeset, a README row and a roadmap status update.

### Key Entities

- **LabResult**: one test result (see FR-001). `panel` groups results; `flag` and `status` are
  the record's words.
- **LabFlag**: normal | low | high | critical-low | critical-high | abnormal.
- **LabResultStatus**: final | preliminary | corrected | cancelled.
- **LabRange**: `{ low?, high?, text? }`; `text` is shown, the bounds are for the consumer's
  own flagging.

## Success Criteria _(mandatory)_

- **SC-001**: In a monochrome rendering, a reader can identify every abnormal and every
  critical result, and every non-final result, from words alone.
- **SC-002**: A screen-reader user hears each panel heading with its collected time, and for
  each row the test, value with unit, reference, flag word and collected time; critical rows are
  announced as critical results.
- **SC-003**: Switching the table between its four looks needs one prop and changes no column,
  word or behaviour; dense mode needs one more.
- **SC-004**: A result shown with no `flag` never gains one from the table, whatever its value
  and range.
- **SC-005**: Installing the item from the registry into a fresh shadcn project succeeds with no
  manual edits.

## Assumptions

- `LabRange` is exactly `{ low?, high?, text? }` as the roadmap brief defines it, so
  `flagLabResult` returns only `low`, `high` or `normal`; critical flags come from the
  consumer's own thresholds (the lab's critical limits are not part of the range).
- `lab` (the reporting lab) is added to `LabResult` beside `specimen`, because the panel
  heading shows both and the record is the only place they can come from.
- The panel heading takes its collected time, specimen and lab from the first result in the
  panel (in input order) that has each fact; rows keep their own collected time in the column.
- Results without a panel are grouped as "Other results" after the named panels, rather than
  hidden or spread between panels.
- Numeric values are formatted with up to three fraction digits as given (13.2 stays "13.2",
  4 stays "4"); the consumer controls precision by passing the number they want shown, or a
  string.
- The signed change uses the vitals-card convention ("+0.8", "−1.2", "±0") and is only shown
  when both value and previous are numbers.
- A cancelled result shows its value muted and suppresses the flag word: the value is part of
  the record, but a flag on a cancelled result would read as a live finding.
- The table takes `timeZone` for stable timestamps. It does not take `now`: nothing it shows
  depends on the current time (no relative "ago"), so a `now` prop would be unused; the
  helpers that do need one (`formatAge`) are not used here.
- Sorting inside each panel, rather than across panels, keeps the panel grouping meaningful
  (sorting across panels would interleave results from different specimens under one heading).
- `dense` drops the note and the resulted time only; the flag, status and change words stay
  because they carry clinical meaning.
- A later `lab-result-table-cards` design reuses `LabResult`, the vocabularies,
  `formatLabRange` and `flagLabResult` from `medkit-utils`.
