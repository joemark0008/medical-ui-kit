# Feature Specification: Immunization List

**Feature Branch**: `013-immunization-list`

**Created**: 2026-12-12

**Status**: Implemented

**Input**: ROADMAP.md phase 2, row 7: "immunization-list (clinical): vaccination record:
vaccine, date, dose in series, site, lot, status given/due/overdue/refused; due and overdue
explicit in words; grouped by vaccine. Shared type `Immunization` in `medkit-utils`." Built
like `medication-list` / `problem-list` (a grouped list in a card with a header summary, `max`
and "Show N more", selectable rows, `variant`, `dense`, `loading`, explicit none/unknown
states).

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Read the vaccination record by vaccine (Priority: P1)

A clinician on the chart summary, a nurse at a school or travel clinic, or the patient in the
portal wants to see which vaccines the patient has had, how many doses of each, and the details
of every dose: which dose in the series it was ("Dose 2 of 3", or a free label such as
"Booster"), when it was given, where on the body and by which route, the lot number and the
manufacturer, who gave it, and any note. Doses of the same vaccine sit together under a heading
that names the vaccine and counts the doses ("3 of 3", "2 doses"), oldest dose first so the
series reads in order, with pending doses at the end of the series.

**Why this priority**: the record is the reason the item exists; every other behaviour builds
on the groups and rows being present, ordered and readable.

**Independent Test**: render about ten fictional entries across five vaccines; check one group
per vaccine in order of first appearance, the heading words and dose counts, the rows within a
group sorted by date given with pending last, and every row's words (dose label, date, site,
route, lot, manufacturer, administered-by, note).

**Acceptance Scenarios**:

1. **Given** entries for several vaccines, **When** the list renders, **Then** each vaccine
   appears once as a heading in the order it first appears in the input, with its doses listed
   beneath it, oldest date first and pending doses (no date given) last.
2. **Given** a vaccine whose entries carry a series size (`of`), **When** its heading renders,
   **Then** it counts the given doses against the series ("2 of 3"); without a series size it
   counts the given doses in words ("2 doses", "1 dose", "None given").
3. **Given** an entry with a series position, **When** its row renders, **Then** it reads
   "Dose 2 of 3" (or "Dose 2" without a size); with a free `doseLabel` that text is shown
   instead; without either, the date stands as the row's primary text, and without a date the vaccine name does.
4. **Given** an entry, **When** its row renders, **Then** it shows the date given, and when
   present the site, the route, the lot number verbatim in a monospace face ("Lot A1234B"),
   the manufacturer, who administered it ("by L. Villanueva") and the note; missing parts are
   left out, never blank.
5. **Given** `groupBy: 'none'`, **When** the list renders, **Then** it is one list without
   headings, newest date first, undated entries last, and each row leads with the vaccine name
   followed by its dose label.

---

### User Story 2 - Tell the status of every dose without colour (Priority: P1)

Everyone reading the record must tell which doses were given, which are due, which are overdue,
and which were refused, contraindicated or not given, on any display and with any vision. The
status is the record's own word: the item never decides that a dose is overdue from the dates,
because that rule belongs to the schedule the consumer validated.

**Why this priority**: the constitution forbids colour-only status and clinical inference by
the item; overdue doses are the safety-relevant case on this screen.

**Independent Test**: render one entry per status; check the status word on each row, the icon
beside given, due and overdue, the abnormal tone only on overdue, the muted rows for refused,
contraindicated and not given; render a due entry whose due date is in the past and check it
still reads "Due".

**Acceptance Scenarios**:

1. **Given** each status, **When** the row renders, **Then** the status word appears
   ("Given", "Due", "Overdue", "Refused", "Contraindicated", "Not given"); an entry without a
   status reads "Given".
2. **Given** `status: 'overdue'`, **When** the row renders, **Then** the word carries the
   abnormal tone and a clock-calendar icon; `due` carries a calendar icon in the neutral
   tone; `given` carries a check icon in the neutral tone.
3. **Given** `refused`, `contraindicated` or `not-given`, **When** the row renders, **Then**
   the row text and the status word read muted, never struck through, and the note (the
   reason) stays visible.
4. **Given** a `due` or `overdue` entry with a `dueDate`, **When** the row renders, **Then** it
   reads "Due 12 Jan 2027" in place of a date given; a due date earlier than today changes
   nothing about the word.
5. **Given** the list header, **When** entries render, **Then** a summary line counts the
   statuses present in a fixed order ("12 given · 1 due · 1 overdue"), leaving out zero counts.

---

### User Story 3 - Open and shorten the record (Priority: P2)

A clinician clicks or keys through the doses to open one, and on the chart summary sees only
the first few entries with a control to show the rest.

**Independent Test**: render with `onSelect` and check click, Enter and Space report the entry
and rows are focusable buttons; render with `max` and check the entry count, the "Show N more"
label (counting entries, not vaccines) and that it expands and collapses.

**Acceptance Scenarios**:

1. **Given** `onSelect`, **When** a row is clicked or focused and Enter or Space is pressed,
   **Then** the handler receives the entry and the row shows a focus ring; without `onSelect`
   rows are static.
2. **Given** `max`, **When** there are more entries than `max`, **Then** only the first `max`
   entries in display order show (the first vaccines fill first), a "Show N more" control
   names the number of hidden entries, and activating it shows all and reads "Show less".

---

### User Story 4 - Fit the record to the screen and state what is not there (Priority: P2)

The consumer embeds the list as a framed card, without a frame, or with zebra rows; in a side
panel switches to one line per dose; shows placeholder rows while loading; and states clearly
that the record was reviewed and holds nothing ("No immunizations recorded", with who recorded
that and when) or that no history is available at all, so an empty box never passes for a
clean record.

**Independent Test**: render each variant with the same data and check the headings, rows,
words and roles are identical and the root reports the variant; render dense and check the
details are dropped while the dose label, date and status word stay; render `loading`,
`status="none"` and `status="unknown"` and an empty list without a status.

**Acceptance Scenarios**:

1. **Given** each of `default`, `plain` and `striped`, **When** the list renders, **Then** the
   headings, rows and words are identical and the root reports the variant; only `striped`
   shades alternate rows.
2. **Given** `dense`, **When** the list renders, **Then** each dose is one line: dose label
   (and vaccine name in flat mode), date given or due, and the status word with its icon;
   site, route, lot, manufacturer, administered-by, the note and the "ago" text are left out.
3. **Given** `loading`, **When** the list renders, **Then** placeholder rows show
   (`loadingRows`, default 3), the region is marked busy and no entry text appears.
4. **Given** `status: 'none'`, **When** the list renders, **Then** it reads "No immunizations
   recorded" with "Recorded <date> by <name>" when given, no list and no summary.
5. **Given** `status: 'unknown'`, or an empty list without a status, **When** the list
   renders, **Then** it reads "Immunization history not available" in the abnormal tone, with
   no list and no summary; an empty list never defaults to "none".
6. **Given** `title`, `actions`, `className` and other attributes, **When** the list renders,
   **Then** the title names the region (default "Immunizations"), the actions sit in the
   header, and the rest is merged and forwarded to the root.

---

### Edge Cases

- Two doses of one vaccine on the same date keep their input order (stable sort).
- An entry with neither `date` nor `dueDate` sorts after dated entries in its group, in input
  order, and shows no date text.
- A `refused`, `contraindicated` or `not-given` entry may carry a `date` (when it was
  recorded): it sorts by that date like a given dose and shows the date plainly.
- A vaccine whose only entries are pending or refused reads "None given" (or "0 of 3" with a
  series size); the group still appears.
- Entries of one vaccine with different series sizes: the heading uses the largest `of`.
- `max` larger than the entry count shows no "Show more" control; `max` of 0 shows the control
  alone with every entry hidden.
- The "N ago" after a given date uses the `now` prop, so tests and the demo are stable; it is
  never shown for a due date, and never turns a due dose into an overdue one.
- Vaccine names are compared exactly after trimming; "MMR" and "mmr" are two groups (the
  consumer owns the naming).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The shared utilities MUST export an `Immunization` record (id, vaccine, date,
  dueDate, status, series `{ dose, of }`, doseLabel, site, route, lot, manufacturer,
  administeredBy, note), an `ImmunizationStatus` type (given, due, overdue, refused,
  contraindicated, not-given) with an editable `immunizationStatusLabel` word table and an
  `immunizationStatusOrder` list, `groupImmunizations(entries)` and
  `summarizeImmunizations(entries)`, each with tests.
- **FR-002**: `groupImmunizations` MUST return groups `{ vaccine, entries, given, of }` in
  order of first appearance of the vaccine name, each group's entries sorted by `date`
  ascending, then entries without a `date` by `dueDate` ascending, then the rest in input
  order; `given` counts the entries whose status is `given` (the default) and `of` is the
  largest series size among the entries, or absent. Stable: ties keep input order.
- **FR-003**: `summarizeImmunizations` MUST return a count per status for every status (zero
  when absent), a missing status counting as `given`.
- **FR-004**: The item MUST render a card region named by `title` (default "Immunizations")
  with an `actions` slot and a summary line in the header, and inside it one section per
  vaccine holding a heading with the vaccine name and the dose count and a list of that
  vaccine's entries; with `groupBy: 'none'` one list named by the title, newest date first,
  undated entries last, no headings.
- **FR-005**: Each row MUST show its primary text (grouped: `doseLabel`, else "Dose N of M"
  / "Dose N", else the date text, else the vaccine name; flat: the vaccine name, then the dose label when any), the
  date text (the given date, or "Due <date>" for `due` and `overdue` with a `dueDate`, or the
  date for the other statuses), the status word from `immunizationStatusLabel`, and when
  present the site, route, lot ("Lot <value>" in a monospace face, verbatim), manufacturer,
  administered-by ("by <name>") and note; rows MUST carry `data-status`.
- **FR-006**: Status tones MUST be: `overdue` abnormal with a `CalendarClock` icon, `due`
  neutral with a `Calendar` icon, `given` neutral with a `Check` icon, `refused`,
  `contraindicated` and `not-given` muted (row text and word) with no line-through; every
  icon MUST be hidden from assistive technology and sit beside the visible word; the item
  MUST NOT derive a status from any date.
- **FR-007**: The header summary MUST read the non-zero counts in `immunizationStatusOrder`
  as "<n> <word>" joined by " · " (words in lower case, e.g. "12 given · 1 due · 1 overdue"),
  and be absent when loading or when the status is not `known`.
- **FR-008**: `onSelect` MUST make each row a focusable button (click, Enter, Space) with a
  visible focus ring; without it rows are static.
- **FR-009**: `max` MUST cap the entries (not the vaccines) in display order behind a "Show N
  more" control that names the hidden count and toggles to "Show less".
- **FR-010**: `variant` (`default`, `plain`, `striped`) MUST come from an exported
  `immunizationListVariants` map with `data-variant` on the root; `striped` shades even rows;
  `dense` MUST be a separate boolean (`data-dense`) that reduces each row to one line (primary
  text, date text, status word with icon) and strips the frame; variants MUST NOT change
  words, semantics or behaviour.
- **FR-011**: The list `status` (`known`, `none`, `unknown`) MUST default to `known` with
  entries and `unknown` without, never to `none`; `none` reads "No immunizations recorded"
  with "Recorded <formatDate(recordedAt)> by <recordedBy>" when given; `unknown` reads
  "Immunization history not available" in the abnormal tone; both hide the list and the
  summary; the root MUST carry `data-status`.
- **FR-012**: `loading` MUST render placeholder rows (`loadingRows`, default 3) and mark the
  region busy, with no entry text and no statement.
- **FR-013**: `now` MUST be the reference for the "N ago" text after a given date in full
  rows (never in dense rows, never after a due date), defaulting to today; dates MUST be
  formatted through `formatDate`.
- **FR-014**: `className` MUST be merged and other props forwarded to the root; the row
  component (`ImmunizationItem`) and the text helpers (dose label, date text, dose count)
  MUST be exported so a consumer can reuse them.
- **FR-015**: The registry entry MUST depend on `@medkit/medkit-utils`, `@medkit/medkit-theme`
  and the `badge`, `button`, `card` and `skeleton` primitives, category `clinical`.
- **FR-016**: Demo data MUST be fictional. The item ships with tests, a registry entry, a docs
  page with a demo (variant switch, dense toggle, grouping switch, a `max` example, none,
  unknown and loading states, selection readout), an npm export, a changeset, a README row
  (alphabetical, status count bumped, "Next up" list updated) and a roadmap status update.

### Key Entities

- **Immunization**: one dose or one pending/declined dose of a vaccine (see FR-001). `status`
  is the record's word; the item shows it and never infers it.
- **ImmunizationStatus**: given | due | overdue | refused | contraindicated | not-given.
- **ImmunizationGroup**: `{ vaccine, entries, given, of? }`, the output of
  `groupImmunizations`.
- **ImmunizationSummary**: `Record<ImmunizationStatus, number>`, the output of
  `summarizeImmunizations`.

## Success Criteria _(mandatory)_

- **SC-001**: In a monochrome rendering, a reader can tell the status of every dose and the
  dose count of every vaccine from words alone.
- **SC-002**: A screen-reader user hears the record as a region named "Immunizations", then one
  list per vaccine named by the vaccine, each entry with its dose, date and status in that
  order.
- **SC-003**: Switching the list between its looks needs one prop and changes no word or
  behaviour; the one-line form needs one more.
- **SC-004**: A dose never gains or loses the word "Overdue" because of the current date;
  only the record's status changes it.
- **SC-005**: A record that was reviewed and holds nothing is distinguishable at a glance from
  a record that is missing.

## Assumptions

- Grouped doses read oldest first so a series reads in order ("Dose 1, Dose 2, Dose 3, Due");
  the flat list reads newest first, as the brief says, so the latest event is on top. Both
  put undated entries last, sorted by due date, so pending doses close each series.
- The dose count in a heading counts `given` doses only: refused, due and overdue doses are
  not doses the patient has had. With a series size it reads "2 of 3"; without, "2 doses",
  "1 dose" or "None given" (the words avoid "0 doses").
- When an entry has neither `doseLabel` nor `series`, the grouped row's primary text is the
  date text, so a yearly influenza dose reads "12 Oct 2026 · Given" without an invented
  "Dose 1"; with no date either (a not-given entry), the vaccine name leads so the status
  word is never repeated as the primary text.
- The date text for a given dose is the date alone (no "Given" prefix, since the status word
  already says it); for `due` and `overdue` it is "Due <dueDate>"; for the other statuses the
  record's `date` (when it was recorded) is shown plainly. An entry with no matching date
  shows no date text.
- `now` is used only for the "N ago" after a given date in full rows, mirroring
  `problem-list`'s onset; it never affects a status word.
- `due` takes a `Calendar` icon and `overdue` a `CalendarClock` icon so the two are
  distinguishable by shape as well as by word; `given` takes `Check`; the three declined
  statuses take no icon, the muted word being enough (the brief asks for "the word").
- `dense` follows `problem-list` (no frame, tight spacing, one line per row) rather than
  `medication-list`, since the two clinical lists are the closest references and a side-panel
  record wants no frame.
- The summary counts every non-zero status (not only given/due/overdue), so a refused dose is
  visible in the header as "1 refused".
- `status="none"` uses a muted check icon (reviewed, nothing recorded); `unknown` uses the
  abnormal tone with an alert icon, as `problem-list` does for "not assessed".
- No `selected` prop: selection state is the consumer's; `onSelect` only reports.
- `groupImmunizations` compares trimmed vaccine names exactly; normalising names is the
  consumer's job.
