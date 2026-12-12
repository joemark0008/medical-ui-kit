# Feature Specification: Encounter Timeline

**Feature Branch**: `012-encounter-timeline`

**Created**: 2026-12-12

**Status**: Implemented

**Input**: ROADMAP.md phase 2, row 6: "encounter-timeline (workflow): a patient's history as a
vertical timeline grouped by day: visits, admissions, discharges, procedures, results, notes,
medication changes; type icon + word; `max` with show more. Shared type `Encounter` in
`medkit-utils`." Built like `problem-list` / `allergy-list` (a grouped list in a card with
`max` and "Show N more", selectable rows, `variant`, `dense`, `loading`) with timestamps shown
the way `appointment-card` shows them (`timeZone`, `<time>` elements).

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Read a patient's history day by day (Priority: P1)

A clinician opening the chart overview or the encounter history screen wants to see what
happened to the patient and when: each day as a heading, and under it the events of that day
with their time of day, what kind of event it was (visit, admission, discharge, procedure,
result, note, medication, imaging, referral, other), a title, and where useful a short summary,
the location and the clinician. The newest day comes first unless the screen asks for oldest
first.

**Why this priority**: the timeline exists to show the history; everything else builds on the
days and events being present, ordered and readable.

**Independent Test**: render twelve fictional events across five days with every kind; check
the day headings and their order, the events under each day with their time, kind word, title,
summary, location and clinician; switch the order and check it reverses; render in two display
zones and check an event near midnight moves to the right day.

**Acceptance Scenarios**:

1. **Given** events on several calendar days, **When** the timeline renders, **Then** each day
   appears once as a heading ("12 Dec 2026") with its events beneath it, newest day first, and
   the events within a day follow the same direction (latest first).
2. **Given** `order` set to oldest first, **When** the timeline renders, **Then** the days and
   the events within each day are reversed.
3. **Given** a display `timeZone`, **When** an event falls near midnight, **Then** it is placed
   under the calendar day it has in that zone and its time of day is shown in that zone.
4. **Given** an event, **When** its row renders, **Then** it shows the time of day, the kind as
   a word, the title, and the summary, location and clinician ("name, role") when present;
   missing parts are left out, never blank.
5. **Given** every kind, **When** rows render, **Then** each kind shows its own marker icon
   next to its word; the icon never stands alone.
6. **Given** a summary longer than two lines, **When** the row renders, **Then** it is clamped
   to two lines and the full text remains available (as the element's title).

---

### User Story 2 - See status and attention flags without colour (Priority: P1)

Everyone reading the history must tell which events were planned, are in progress, completed
or cancelled, and which the consumer has flagged as needing attention, on any display and with
any vision. The flag is the consumer's: the timeline never decides that an event needs
attention.

**Why this priority**: the constitution forbids colour-only status and inference by the item.

**Independent Test**: render events with each status and one flagged event; check the status
word, the muted cancelled row, the "Needs attention" badge, and that an unflagged result with a
worrying title gains no badge.

**Acceptance Scenarios**:

1. **Given** a `status`, **When** the row renders, **Then** the status word appears ("Planned",
   "In progress", "Completed", "Cancelled"); without a status no status word appears.
2. **Given** `status: 'cancelled'`, **When** the row renders, **Then** its text reads muted
   beside the word, never struck through.
3. **Given** `flagged: true`, **When** the row renders, **Then** a "Needs attention" badge in
   the abnormal tone appears; without it, no badge, whatever the title or kind.
4. **Given** `tags`, **When** the row renders, **Then** each tag is an outline badge in the
   order given.

---

### User Story 3 - Open, filter and shorten the history (Priority: P2)

A clinician clicks or keys through the events to open one, narrows a long history to a few
kinds with a filter the screen provides, and on the chart overview sees only the latest few
events with a control to show the rest.

**Independent Test**: render with `onSelect` and check click, Enter and Space report the event
and rows are focusable buttons; render with `filter` and check only those kinds remain and days
without a match disappear; render with `max` and check the event count, the "Show N more" label
(counting events, not days) and that it expands.

**Acceptance Scenarios**:

1. **Given** `onSelect`, **When** a row is clicked or focused and Enter or Space is pressed,
   **Then** the handler receives the event and the row shows a focus ring; without `onSelect`
   rows are static.
2. **Given** `filter` listing some kinds, **When** the timeline renders, **Then** only events
   of those kinds appear, days with no remaining events are omitted, and an empty filter list
   shows no events with a message saying no events match.
3. **Given** `max`, **When** there are more events than `max`, **Then** only the first `max`
   events in display order show, a "Show N more" control names the number of hidden events,
   and activating it shows all and reads "Show less".
4. **Given** the item's kind words are exported, **When** a consumer builds a kind filter,
   **Then** every kind has a word to label it, in a fixed order.

---

### User Story 4 - Fit the timeline to the screen (Priority: P2)

The consumer embeds the timeline as a framed card or without a frame, and in a side panel
switches to one line per event (time, kind icon with its hidden word, title) with smaller day
headings, without losing any word.

**Independent Test**: render each variant with the same data and check the days, rows, words
and roles are identical and the root reports the variant; render dense and check the summary,
location, clinician and tags are dropped while time, kind word, title, status and flag stay;
render `loading` and the empty state.

**Acceptance Scenarios**:

1. **Given** each of `default` and `plain`, **When** the timeline renders, **Then** the headings,
   rows and words are identical and the root reports the variant.
2. **Given** `dense`, **When** the timeline renders, **Then** each event is one line: time, kind
   icon with its word hidden from sight but read by assistive technology, title, and the status
   word or "Needs attention" badge when set; summary, location, clinician and tags are left out.
3. **Given** `loading`, **When** the timeline renders, **Then** placeholder rows show
   (`loadingRows`, default 3), the region is marked busy and no event text appears.
4. **Given** no events, **When** the timeline renders, **Then** it reads `emptyMessage`
   ("No encounters recorded" by default), never a blank box.
5. **Given** `title`, `actions`, `className` and other attributes, **When** the timeline renders,
   **Then** the title names the region (default "History"), the actions sit in the header, and
   the rest is merged and forwarded to the root.

---

### Edge Cases

- A malformed `at` (not a date) cannot be placed on a day: such events are collected in a last
  "Date unknown" group, whatever the order, and show the raw value instead of a time.
- Two events at the same instant keep their input order (stable grouping).
- `max` larger than the event count shows no "Show more" control; `max` of 0 shows the control
  alone with every event hidden.
- `filter` with every kind equals no filter; `filter: []` shows no events and the "no events
  match" message rather than `emptyMessage`.
- A clinician without a role reads the name alone, no trailing comma.
- `tags: []` renders no badge row.
- The day heading is formatted in the display zone, so the same event never shows a date that
  disagrees with its time.
- A day with events hidden by `max` still shows if at least one event is visible; the hidden
  count counts events, not days.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The shared utilities MUST export an `Encounter` record (id, kind, at, title,
  summary, location, clinician `{ name, role }`, status, flagged, tags), an `EncounterKind`
  type (visit, admission, discharge, procedure, result, note, medication, imaging, referral,
  other) with an ordered `encounterKinds` list and an editable `encounterKindLabel` word table,
  an `EncounterStatus` type (planned, in-progress, completed, cancelled) with an ordered
  `encounterStatuses` list and an editable `encounterStatusLabel` word table, and
  `groupEncountersByDay(encounters, order, timeZone)`, each with tests.
- **FR-002**: `groupEncountersByDay` MUST return groups `{ day, label, encounters }` where
  `day` is the calendar date (YYYY-MM-DD) in the given zone (the viewer's zone when none is
  given), `label` reads "12 Dec 2026" in that zone, groups and the events within them follow
  `order` (`desc` newest first by default, `asc` oldest first), ties keep input order, and
  events whose `at` is not a date form a trailing group with `day: 'unknown'` and label
  "Date unknown".
- **FR-003**: The item MUST render a card region named by `title` (default "History") with an
  `actions` slot in the header, and inside it an ordered list of days, each day a list item
  holding a heading with the day label and a nested ordered list of that day's events; the
  vertical rule and the markers MUST be decorative and hidden from assistive technology.
- **FR-004**: Each event row MUST show the time of day in a `time` element with the ISO
  instant (the raw value without a `time` element when `at` is not a date), the kind word from
  `encounterKindLabel` with the kind's icon, the title, and when present the summary (clamped
  to two lines with the full text as a title), the location, the clinician ("name, role" or
  "name"), the status word from `encounterStatusLabel`, the "Needs attention" badge when
  `flagged`, and the tags as outline badges; rows MUST carry `data-kind`, `data-status` and
  `data-flagged`.
- **FR-005**: `cancelled` MUST mute the row text beside the word, with no line-through;
  `in-progress` MAY use the normal tone; the item MUST NOT derive a status or a flag from the
  time, the kind or the title.
- **FR-006**: `onSelect` MUST make each row a focusable button (click, Enter, Space) with a
  visible focus ring; without it rows are static.
- **FR-007**: `filter` MUST limit the events to the listed kinds before grouping and capping;
  an empty list MUST show no events and the message "No encounters match the filter".
- **FR-008**: `max` MUST cap the events (not the days) in display order behind a "Show N more"
  control that names the hidden count and toggles to "Show less".
- **FR-009**: `variant` (`default`, `plain`) MUST come from an exported
  `encounterTimelineVariants` map with `data-variant` on the root; `dense` MUST be a separate
  boolean (`data-dense`) that reduces each row to one line (time, icon with hidden word, title,
  status word or flag badge) and shrinks the day headings; variants MUST NOT change words,
  semantics or behaviour.
- **FR-010**: `loading` MUST render placeholder rows (`loadingRows`, default 3) and mark the
  region busy; with no events the item MUST read `emptyMessage` (default "No encounters
  recorded").
- **FR-011**: `timeZone` MUST govern both the day grouping and the time of day; `order` MUST
  be reported on the root as `data-order`.
- **FR-012**: `className` MUST be merged and other props forwarded to the root; the kind icon
  map MUST be exported so a consumer can reuse the icons in a filter.
- **FR-013**: The registry entry MUST depend on `@medkit/medkit-utils`, `@medkit/medkit-theme`
  and the `badge`, `button`, `card` and `skeleton` primitives, category `workflow`.
- **FR-014**: Demo data MUST be fictional. The item ships with tests, a registry entry, a docs
  page with a demo (variant switch, dense toggle, order switch, a kind filter, a `max`
  example, selection readout, loading and empty), an npm export, a changeset, a README row and
  a roadmap status update.

### Key Entities

- **Encounter**: one event in a patient's history (see FR-001). `kind`, `status` and
  `flagged` are the record's words; the item shows them and never infers them.
- **EncounterKind**: visit | admission | discharge | procedure | result | note | medication |
  imaging | referral | other.
- **EncounterStatus**: planned | in-progress | completed | cancelled.
- **EncounterDayGroup**: `{ day, label, encounters }`, the output of `groupEncountersByDay`.

## Success Criteria _(mandatory)_

- **SC-001**: In a monochrome rendering, a reader can tell the kind, the status and whether an
  event needs attention from words alone.
- **SC-002**: A screen-reader user hears the history as a list of days, each with its date and
  a list of events, each event with its time, kind, title and details in that order.
- **SC-003**: Switching the timeline between its looks needs one prop and changes no word or
  behaviour; the one-line form needs one more.
- **SC-004**: An event never gains a status or an attention flag it does not carry, whatever
  the current time or its title.
- **SC-005**: A consumer can build a complete kind filter from the exported words and icons
  without reading the item's source.

## Assumptions

- Events within a day follow the same direction as the days (`desc`: latest first), so the
  whole timeline reads one way; a reader scanning down always moves in time the same way.
- Day keys and labels are computed in the display zone (not in UTC like `formatDate`), because
  a day heading that disagrees with the times under it would be wrong; the label uses the same
  "12 Dec 2026" shape as `formatDate`.
- A malformed `at` is tolerated (a trailing "Date unknown" group showing the raw value) rather
  than thrown, matching `appointment-card`, so one bad record does not blank the history.
- Without a `status` no status word is shown: most history events are simply past, and a
  default word would add noise to every row. `in-progress` uses the normal tone (as in
  `appointment-card`), `planned` and `completed` are neutral, `cancelled` is muted.
- Dense keeps the status word and the "Needs attention" badge beyond the brief's "time, icon,
  title", because dropping them would hide a safety cue the consumer set; they cost one short
  badge at the end of the line.
- `filter: []` is "nothing selected" and shows nothing, with a distinct message ("No encounters
  match the filter") so it is not mistaken for an empty record; `filter` undefined shows all.
- The `max` cap counts events across days in display order, like `problem-list` counts rows
  across groups; a day shows as soon as one of its events is visible.
- Day headings are `sticky` within a scrolling container on the card surface, which gives the
  "sticky-looking" heading without any script.
- `encounterKinds` and `encounterStatuses` ordered lists are exported alongside the word
  tables (as `appointmentStatuses` is) so a consumer's filter and the tests share one order.
- No `selected` prop: selection state is the consumer's; `onSelect` only reports.
