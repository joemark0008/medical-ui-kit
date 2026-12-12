# Feature Specification: Medication List

**Feature Branch**: `008-medication-list`

**Created**: 2026-12-12

**Status**: Implemented

**Input**: ROADMAP.md phase 2, row 2: "medication-list (clinical): current medications on the
chart: name, dose, route, frequency, indication, prescriber, start/stop; status
active/held/PRN/discontinued; high-alert in words; grouped by status. Shared type `Medication`
in `medkit-utils`." Built like `allergy-list` (card list with rows, dense, `max`, `onSelect`,
loading, empty state) with the `variant` convention from `triage-badge` and `patient-card`.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Read the current medications (Priority: P1)

A nurse, pharmacist or physician opening a chart needs the current medications at a glance:
what the patient takes, how much, by which route and how often, and whether an order is active,
as needed, held or discontinued. Rows are grouped by status so the active orders come first and
discontinued ones are out of the way but still visible. High-alert medications say so in words.

**Why this priority**: The medication list is the most consulted part of a chart; a list that
mixes active and discontinued orders, or that marks high-alert drugs by colour alone, is the
failure mode this item exists to prevent.

**Independent Test**: Render a list of fictional medications with every status and one
high-alert entry; check the groups appear in the order active, as needed, held, discontinued,
that each row shows name, dose, route and frequency as text, that the high-alert row carries
the words "High alert", and that the header counts active orders.

**Acceptance Scenarios**:

1. **Given** medications with mixed statuses, **When** the list renders, **Then** rows are
   grouped under headings "Active", "As needed", "Held" and "Discontinued" in that order and
   empty groups are not shown.
2. **Given** a medication with dose, route and frequency, **When** its row renders, **Then** all
   three appear as text in that order, and missing parts are simply omitted.
3. **Given** a medication flagged high-alert, **When** its row renders, **Then** it shows the
   words "High alert" with an icon, in the critical tone; the words are present in the row's
   text so a screen reader hears them.
4. **Given** a held medication, **When** its row renders, **Then** it shows the word "Held" in
   the abnormal tone, and its note (reason) if given.
5. **Given** a list with active orders, **When** the header renders, **Then** it summarises the
   counts ("4 active · 1 held").

---

### User Story 2 - Understand the order's context (Priority: P2)

Beyond the sig line, a reader wants the indication, who prescribed it and when it started or
stopped. Those are secondary and sit below the sig in muted text; the dense mode drops them for
long lists and worklists.

**Independent Test**: Render one medication with indication, prescriber, start and stop dates
and check they are shown as text in the default mode and omitted in dense mode; dates are
formatted as "12 Apr 2026".

**Acceptance Scenarios**:

1. **Given** indication and prescriber, **When** the row renders, **Then** it shows "for
   <indication>" and "<prescriber>".
2. **Given** a start date and a stop date, **When** the row renders, **Then** it shows "Started
   12 Apr 2026" and "Stopped 20 Apr 2026".
3. **Given** dense mode, **When** the row renders, **Then** it is one line: name, sig and the
   status word; context lines are omitted.

---

### User Story 3 - Fit the list into cards, sheets and panels (Priority: P2)

The same list sits as a card on a chart summary, as a plain section inside a sheet, and as a
compact panel in a worklist. A consumer chooses the look (`default` card, `plain`, `outline`),
density, a `max` row cap with a "Show N more" control, and can make rows selectable. The list
handles loading and an empty chart without a blank box.

**Independent Test**: Render each variant with the same data and check the content, groups and
accessible names are identical; render with `max` and check the control; render with `onSelect`
and check rows are buttons that report their medication; render empty and loading.

**Acceptance Scenarios**:

1. **Given** each variant, **When** the list renders, **Then** the groups, rows and accessible
   names are identical and the root reports the active variant.
2. **Given** `max` 3 and five medications, **When** the list renders, **Then** three rows show
   with a "Show 2 more" control that reveals the rest and then reads "Show less".
3. **Given** `onSelect`, **When** a row is activated by click or keyboard, **Then** the handler
   receives that medication.
4. **Given** an empty list, **When** it renders, **Then** it says "No medications recorded".
5. **Given** `loading`, **When** it renders, **Then** it shows placeholder rows, is marked busy
   and shows no medication text.

---

### Edge Cases

- A medication without a status is treated as active.
- A medication with only a name still renders a row (name only).
- `groupBy: 'none'` keeps the input order in one list without headings.
- The `max` cap counts rows across groups in display order, so the first groups fill first.
- Discontinued medications are shown in muted text but never struck through: a struck drug name
  can be misread.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The shared utilities MUST export a `Medication` record (id, name, dose, route,
  frequency, indication, prescriber, startDate, stopDate, status, highAlert, note), a
  `MedicationStatus` type (`active`, `prn`, `held`, `discontinued`), an editable
  `medicationStatusLabel` word table, a `medicationStatusOrder` list and a `groupMedications`
  helper, with tests.
- **FR-002**: The item MUST render the medications grouped by status in the order active, as
  needed, held, discontinued; a missing status counts as active; empty groups are not rendered;
  order within a group is the input order.
- **FR-003**: Each row MUST show the name and, when present, dose, route and frequency as text,
  then indication, prescriber, start and stop dates in muted text (not in dense mode), then the
  note.
- **FR-004**: High-alert medications MUST carry the words "High alert" with an icon in the
  critical tone; held medications the word "Held" in the abnormal tone; as-needed "As needed";
  discontinued "Discontinued" in muted text. Colour is never the only cue.
- **FR-005**: The header MUST show a title (default "Medications"), a summary line with the
  counts of active, as-needed and held orders, and an `actions` slot.
- **FR-006**: The item MUST take `variant` (`default` card, `plain`, `outline`) from an exported
  `medicationListVariants` map and a `dense` boolean; the root MUST carry `data-variant` and
  `data-dense`; variants MUST NOT change content or behaviour.
- **FR-007**: `max` MUST cap the rows shown behind a "Show N more" / "Show less" control.
- **FR-008**: `onSelect` MUST make each row a button that reports its medication.
- **FR-009**: `loading` MUST show placeholder rows and mark the root busy; an empty list MUST
  show "No medications recorded".
- **FR-010**: The root MUST be a labelled region (`role="region"` named by the title); each
  group MUST be a list named by its heading; rows MUST be list items.
- **FR-011**: `className` MUST be merged and other props forwarded to the root; the root MUST
  carry `data-slot="medication-list"`; rows `data-slot="medication-item"` and `data-status`.
- **FR-012**: Demo data MUST be fictional. The item ships with tests, a registry entry, a docs
  page with a demo, an npm export, a changeset, a README row and a roadmap status update.

### Key Entities

- **Medication**: one order on the chart (see FR-001).
- **MedicationStatus**: active | prn | held | discontinued.

## Success Criteria _(mandatory)_

- **SC-001**: In a monochrome rendering, a reader can tell active, held, as-needed and
  discontinued orders apart and spot every high-alert row from words alone.
- **SC-002**: A screen-reader user hears the title, each group heading, and for each row the
  name, sig and status words.
- **SC-003**: Switching the list from a card to a plain section needs one prop.
- **SC-004**: Installing the item from the registry into a fresh shadcn project succeeds with no
  manual edits.

## Assumptions

- Dose, route and frequency are free text shown verbatim; the item does not parse or validate
  them (presentation only).
- "As needed" (PRN) is modelled as a status alongside active, held and discontinued, as the
  roadmap says; a PRN order is listed after the scheduled active orders.
- The high-alert flag comes from the record (the site's list); the item makes no judgement.
- `medication-list-table` (roadmap row 9) is a later design on the same `Medication` record.
