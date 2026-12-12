# @joemark0008/medkit

## 0.4.0

### Minor Changes

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - App shell: `AppSidebar` (sections) with the `AppSidebarRail` and `AppSidebarPatient` designs,
  `DashboardShell` (sidebar) with the `DashboardShellTopnav` and `DashboardShellSplit` designs, and
  `StatCard` for KPI tiles. Shared `NavItem`, `NavGroup`, `AppBrand`, `AppUser`, `Crumb` and `Stat`
  records with `flattenNav`, `findNavItem`, `navItemContains`, `trendOf`, `formatStatDelta` and
  `formatStatValue` in the lib. Every item takes `variant` and `dense`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `AppointmentCard`: one appointment for clinic schedules, patient portals, check-in desks and
  provider worklists. The header reads the start date and time, the end time of day and the
  duration ("12 Dec 2026, 08:30 – 09:00 (30 min)"), the schedule's status as a word (Scheduled,
  Confirmed, Checked in, In progress, Completed, Cancelled, No-show; checked-in and in-progress in
  the normal tone, cancelled and no-show muted; never inferred from the clock) and an `actions`
  slot (Check in, Reschedule, Join) that never selects the card. Below it the patient as a compact
  identity line (initials, name, MRN, age, sex) with a `TriageBadge` when the record carries
  `triageLevel`, and a description list of facts: Type, Modality (icon and word: In person, Video,
  Phone), Location, Provider ("name, role"), Reason, Note. `hidePatient` for patient-facing
  screens, `onSelect` (click, Enter, Space), `variant` (`default`, `plain`, `outline`) via
  `appointmentCardVariants`, `dense` (one row: time, patient, modality icon, status, actions),
  `loading`, `timeZone`, `now`; `appointmentStatusTone`, `appointmentSexLabel` and
  `defaultAppointmentLabel` exported. `medkit-utils` gains the `Appointment` record,
  `AppointmentStatus`, `appointmentStatuses`, `appointmentStatusLabel`, `AppointmentModality`,
  `appointmentModalities`, `appointmentModalityLabel`, `AppointmentProvider`,
  `AppointmentPatient`, `formatTime` and `formatDuration`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `BedBoard`: a unit's beds as a grid grouped by bay. Each tile shows the bed label, the
  status as an icon and a word (occupied, empty, cleaning, blocked, reserved), the patient with
  sex and age, a dense `TriageBadge`, the length of stay and flags; the header counts beds per
  status. `variant` (`default`, `plain`, `outline`) via `bedBoardVariants`, `dense`, `bays` order,
  `now`, `onSelect` tiles, `loading` and an empty state; `BedTile` and `summarizeBedsLine`
  exported. `medkit-utils` gains the `Bed` record, `BedStatus`, `bedStatuses`, `bedStatusLabel`,
  `bedStatusOf`, `groupBeds`, `summarizeBeds` and `formatLengthOfStay`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `CareTeamCard`: the patient's care team as a card of members with name, role and
  specialty, service, phone (tel link), pager and email (mailto link), and since when; "Primary"
  and "On call" as words, primary members first. `variant` (`default`, `plain`, `outline`) via
  `careTeamCardVariants`, `dense`, `max`, `sort`, `onSelect`, `loading` and an empty state;
  `CareTeamMemberItem` and `summarizeCareTeamLine` exported. `medkit-utils` gains the
  `CareTeamMember` and `CareTeamContact` records and `sortCareTeam`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `ClinicalNote`: one note as a document with the kind or title, author and role, time, the
  status as a word (Draft in the abnormal tone, Signed in the normal tone, Amended) with signing
  and cosigning lines, tags, and its sections as labelled regions with paragraphs and line breaks
  kept. `variant` (`default`, `plain`, `outline`) via `clinicalNoteVariants`, `dense`,
  `collapsible` / `defaultCollapsed`, `timeZone`, `actions`, `loading`; `NoteSectionBlock` and
  `noteParagraphs` exported. `medkit-utils` gains the `ClinicalNoteRecord` and `NoteSection` records,
  `NoteKind`, `NoteStatus`, their word tables and `soapSections`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `EncounterTimeline`: a patient's history as a vertical timeline for the chart overview and
  the encounter history screen. Events are grouped by calendar day in the display `timeZone`
  (newest first by default, `order` `desc` | `asc`) under a sticky day heading ("12 Dec 2026"),
  each row on a decorative rule with a marker icon per kind (visit, admission, discharge,
  procedure, result, note, medication, imaging, referral, other; the kind word always visible or
  screen-reader only), the time of day in a `time` element, the title, a two-line summary, the
  location, the clinician ("name, role"), the record's status word (Planned, In progress,
  Completed, Cancelled muted), a "Needs attention" badge when the record is `flagged` (never
  inferred) and tags as outline badges. `onSelect` makes rows buttons (click, Enter, Space),
  `filter` limits the kinds, `max` caps the events behind "Show N more", `dense` reduces each row
  to one line, `variant` (`default`, `plain`) via `encounterTimelineVariants`, `title`
  ("History"), `actions`, `emptyMessage`, `loading`/`loadingRows`. `encounterKindIcon`,
  `encounterStatusTone`, `flaggedLabel`, `noMatchMessage`, `encounterClinician` and
  `EncounterItem` exported. `medkit-utils` gains the `Encounter` record, `EncounterKind`,
  `encounterKinds`, `encounterKindLabel`, `EncounterStatus`, `encounterStatuses`,
  `encounterStatusLabel`, `EncounterClinician`, `EncounterDayGroup`, `groupEncountersByDay`,
  `unknownDay` and `unknownDayLabel`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `ImmunizationList`: a patient's vaccination record for the chart summary, school and travel
  clinics and the patient portal. Doses are grouped by vaccine (order of first appearance) under
  a heading that counts them ("2 of 3", "2 doses", "None given"), oldest first with pending doses
  last, or shown as one flat list newest first (`groupBy` `vaccine` | `none`). Each row shows the
  dose label ("Dose 2 of 3", or free `doseLabel` text), the date given or "Due <date>", the
  record's status word (Given with a check, Due with a calendar, Overdue in the abnormal tone
  with a clock-calendar icon, Refused, Contraindicated and Not given muted; never computed from
  dates), the site, route, lot verbatim in mono, manufacturer, administered-by and note. The
  header counts the statuses ("12 given · 1 due · 1 overdue"). `onSelect` makes rows buttons
  (click, Enter, Space), `max` caps the entries behind "Show N more", `dense` reduces each row to
  one line, `variant` (`default`, `plain`, `striped`) via `immunizationListVariants`, `status`
  `known` | `none` ("No immunizations recorded" with `recordedAt`/`recordedBy`) | `unknown`
  ("Immunization history not available"), `title` ("Immunizations"), `actions`, `now`,
  `loading`/`loadingRows`. `immunizationStatusIcon`, `immunizationStatusTone`, `noneMessage`,
  `unknownMessage`, `immunizationDoseLabel`, `immunizationDateText`, `immunizationDoseCount`,
  `immunizationDetails`, `immunizationSummaryText` and `ImmunizationItem` exported.
  `medkit-utils` gains the `Immunization` record, `ImmunizationSeries`, `ImmunizationStatus`,
  `immunizationStatuses`, `immunizationStatusOrder`, `immunizationStatusLabel`,
  `ImmunizationGroup`, `ImmunizationSummary`, `immunizationDate`, `sortImmunizations`,
  `groupImmunizations` and `summarizeImmunizations`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `LabResultTableCards`: the cards design of the lab result table for phones, patient
  portals and side panels, on the same `LabResult` record as `LabResultTable`. A responsive grid
  of cards (one column on phones, two from `sm`, three from `lg`), grouped under a `section` with
  a heading per panel (panel name, "Collected <time>" via `formatDateTime` and `timeZone`,
  specimen, lab) or one grid with `groupBy="none"`. Each card shows the test and code, a status
  badge when not final (a cancelled card is muted and shows no flag), the value large with its
  unit (`formatLabValue`) and the signed change (`formatLabDelta`), the record's flag as a word
  in its tone (critical with an icon, a hidden "Critical result" description and a tinted card),
  a decorative reference bar (normal band and value marker, `aria-hidden`) when the value and
  both bounds are numeric, the reference text (`formatLabRange`) and the note. `selectedId` /
  `onSelect` make the test name a button that covers the card; `renderActions` at the foot never
  selects; `label`, `loading` / `loadingCards`, `emptyMessage`, `variant` (`default`, `plain`)
  via `labResultTableCardsVariants` and `dense` (value and flag on one line, no bar or note). No
  sorting: cards keep input order. Also exported: `LabResultTableCardsProps`,
  `LabResultTableCardsVariant`, `ungroupedPanelCardsLabel`, `rangeBarGeometry`, `RangeBarGeometry`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `LabResultTable`: laboratory results in a table grouped by panel, each panel headed by its
  name, collected time, specimen and lab; each row shows the test and code, the value with unit
  (numbers right aligned in tabular numerals, strings verbatim), the reference text, the record's
  flag as a word ("Low"/"High"/"Abnormal" in the abnormal tone, "Critical low"/"Critical high" in
  the critical tone with an icon and a spoken "Critical result"), the status word when not final,
  the note and the signed change from the previous result. Sorting on Test, Value and Collected
  inside each panel, selectable rows (click, Enter, Space), `variant` (`default`, `plain`,
  `striped`, `grid`) via `labResultTableVariants`, `dense`, `groupBy`, `caption`, `loading`,
  `emptyMessage`, `timeZone`; `sortLabResults` and `ungroupedPanelLabel` exported. The table
  never computes a flag. `medkit-utils` gains the `LabResult` record, `LabRange`, `LabPanel`,
  `LabFlag`, `LabFlagStatus`, `labFlagLabel`, `labFlagStatus`, `LabResultStatus`,
  `labResultStatusLabel`, `formatLabRange`, `formatLabValue`, `formatLabDelta`,
  `groupLabResults` and the opt-in `flagLabResult(value, range)` helper.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `MedicationListTable`: the table design of the medication list for MAR-style screens,
  reconciliation and pharmacy review, on the same `Medication` record as `MedicationList`.
  Columns Medication (name, "High alert" badge with icon in the critical tone, note under the
  name), Dose, Route, Frequency, Indication, Prescriber, Started, Stopped (via `formatDate`) and
  Status ("Held" with icon in the abnormal tone, "Discontinued" muted); missing values are a
  labelled dash. `groupBy` (`status`: one row group per status in `medicationStatusOrder` with a
  heading row "Active (4)"; `none`), `sortable` on Medication, Started, Stopped and Status inside
  each group with `defaultSort`/`onSortChange` (missing dates last, Status by
  `medicationStatusOrder`), `selectedId`/`onSelect` rows (click, Enter, Space), `renderActions`
  column that never selects, `columns` to hide columns (Medication and Status always show;
  Indication off by default when `dense`), `status` (`known` | `none` | `unknown` → "No current
  medications" / "Medications not reconciled"), `loading`/`loadingRows`, `emptyMessage`,
  `caption`, `now`, `variant` (`default`, `plain`, `striped`, `grid`) via
  `medicationListTableVariants` and `dense`. Also exported: `MedicationTableColumn`,
  `medicationTableColumns`, `medicationTableColumnLabel`, `MedicationListTableSort`,
  `MedicationListTableSortKey`, `sortMedications`, `MedicationListTableStatus`,
  `medicationListTableStatusMessage`, `MedicationListTableVariant`, `MedicationListTableProps`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `MedicationList`: the current medications on a chart, grouped by status (active, as
  needed, held, discontinued) with name, dose, route and frequency per row, then indication,
  prescriber and start/stop dates; "High alert" and "Held" in words. `variant` (`default`,
  `plain`, `outline`) via `medicationListVariants`, `dense`, `max` with "Show N more", `onSelect`,
  `loading` and an explicit empty state; `MedicationItem` and `medicationSig` exported.
  `medkit-utils` gains the `Medication` record, `MedicationStatus`, `medicationStatusLabel`,
  `medicationStatusOrder` and `groupMedications`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `OrderList`: a patient's orders grouped by kind (medication, lab, imaging, procedure,
  diet, nursing, consult, other) or by status, each row with a kind icon, name and detail, the
  priority as a word (Urgent, STAT in the abnormal and critical tones), the status word (Active,
  Pending, Held, Completed, Cancelled), who ordered it and when, the due time and a note; STAT
  orders first in their group. `variant` (`default`, `plain`, `outline`) via `orderListVariants`,
  `dense`, `max`, `onSelect`, `timeZone`, `loading` and an empty state; `OrderItem` and
  `summarizeOrdersLine` exported. `medkit-utils` gains the `Order` record, `OrderKind`,
  `OrderPriority`, `OrderStatus`, their word tables and `groupOrders`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `PatientCard`: a compact patient summary for lists, dashboards, search results and side
  panels. Identity row (avatar, name, sex, MRN, date of birth and age), flags in words with the
  theme status colours (allergies summary, code status, isolation precautions, alerts), optional
  facts (PCP, payer, contact), `onSelect` for a clickable card, an `actions` slot, `variant`
  (`default`, `plain`, `outline`) via `patientCardVariants`, `dense` and `loading`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `PatientSearch`: a controlled patient lookup box for the registration desk, the chart
  switcher and worklists, built on the shadcn `command` primitive (cmdk). The consumer owns the
  `query` (`onQueryChange`, or uncontrolled from `defaultQuery`) and the `results`; the box never
  filters (`shouldFilter` off) so a server search with MRN and phonetic matching stays in charge.
  Each row shows the avatar, name, sex word and age, MRN in mono, date of birth and the record's
  status word, with the matched stretch of the name or MRN wrapped in a `mark` (literal,
  case-insensitive; `highlight={false}` turns it off). Arrow keys move through the rows, Enter or
  a click calls `onSelect(patient)`; rows are keyed by the patient id so duplicate names stay
  apart. States in words: "Type at least N characters" below `minLength` (2), loading placeholders
  with a busy marker, `emptyMessage` ("No patients match"), "N more, refine your search" beyond
  `maxResults` (8), and `recent` patients under a "Recent" heading while the query is empty.
  `label` ("Search patients"), `placeholder` ("Search by name or MRN"), `now`, `renderResult`,
  `variant` (`default`, `plain`, `inline` which shows the input alone until there is a query) via
  `patientSearchVariants`, and `dense` one-line rows without the avatar. `PatientSearchResult`,
  `patientSearchText` and `patientSearchSexLabel` exported. `medkit-utils` gains
  `matchPatients(patients, query, { minLength })` (case-insensitive substring on name and MRN,
  MRN prefix matches first, stable) and `MatchPatientsOptions`. The package now depends on
  `cmdk`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `PatientTableCards`: the cards design of the patient table, a responsive grid of patient
  cards with selection, actions, `variant` (`default`, `plain`) and `dense`. The patient record is
  now shared: `Patient`, `PatientSex`, `PatientStatus` and `patientStatusLabel` live in
  `medkit-utils` (`@/lib/medkit`); `PatientBannerPatient` and `PatientTablePatient` are built on
  it. Breaking: `PatientSex` is no longer exported from `patient-banner`; import it from
  `@/lib/medkit` (or from the package root, unchanged).

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `ProblemList`: a patient's conditions and diagnoses grouped by status (active, chronic,
  inactive, resolved) with a count per group; each row shows the name, the code verbatim with its
  system ("ICD-10 E11.9"), the onset (date with "N ago", or free text) and the severity in words
  ("Severe" in the abnormal tone), then recorded-by and note. Explicit "No active problems" (with
  recorded line) and "Problems not assessed" states. `variant` (`default`, `plain`, `striped`)
  via `problemListVariants`, `dense`, `groupBy`, `max` with "Show N more", `onSelect`, `loading`,
  `now`; `ProblemItem`, `problemCode` and `formatProblemOnset` exported. `medkit-utils` gains the
  `Problem` record, `ProblemStatus`, `ProblemSeverity`, `problemStatusLabel`,
  `problemStatusOrder`, `problemSeverityLabel`, `problemOnsetDate` and `sortProblems`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `TaskList`: nursing and ward tasks grouped by when they are due (overdue, due now, later,
  done, cancelled) against a `now` you control, each row with title, kind, patient and bed, due
  time, priority as a word (Urgent, STAT in the abnormal and critical tones), assignee and note,
  and a checkbox (`onToggle`) to mark it done. `variant` (`default`, `plain`, `outline`) via
  `taskListVariants`, `dense`, `max`, `onSelect`, `dueWindowMinutes`, `timeZone`, `loading` and
  an empty state; `TaskItem`, `formatDue` and `summarizeTasksLine` exported. `medkit-utils` gains
  the `Task` record, `TaskPriority`, `TaskStatus`, `TaskKind`, `TaskBucket`, their word tables,
  `taskBucketOf` and `groupTasks`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `TriageBadge`: an acuity badge for ED boards, triage queues and worklists. Shows the triage
  level 1-5 as its number and word (ESI wording by default, any five-level scale through `scale`),
  never colour alone; levels 1-2 use the critical tone, 3 abnormal, 4-5 normal. `variant`
  (`default`, `solid`, `outline`) via `triageBadgeVariants`, `dense` and `showLabel`.
  `medkit-utils` gains `TriageLevel`, `TriageStatus`, `triageLevels`, `triageLevelLabel` and
  `triageLevelStatus`.

- [#5](https://github.com/joemark0008/medical-ui-kit/pull/5) [`bcb5a3f`](https://github.com/joemark0008/medical-ui-kit/commit/bcb5a3f82af62b0734902e266a43fd59606eb511) Thanks [@joemark0008](https://github.com/joemark0008)! - New `VitalsChart`: the trend of one vital over time on the shadcn `chart` primitive
  (recharts). A 2px line with a point per reading, the reference range as a band, the critical
  bounds as dashed lines, and flagged readings drawn in the status colour with the word (Low, High,
  Critical high) in the tooltip, the header and a readings table that is always present for screen
  readers (`showTable` makes it visible). Labels, units, ranges and digits come from
  `vitalDefinitions` in `vitals-card` or your own props; a point can carry a `status` override.
  `variant` (`default`, `plain`, `outline`) via `vitalsChartVariants`, `dense`, `timeZone`,
  `actions`, `loading`; `assessPoints`, `valueDomain`, `describePoint` and `vitalStatusColor`
  exported. The package now depends on `recharts`.

## 0.3.0

### Minor Changes

- [#3](https://github.com/joemark0008/medical-ui-kit/pull/3) [`06c4d0d`](https://github.com/joemark0008/medical-ui-kit/commit/06c4d0d625276df8d6d075cc70010cce7e1b4db4) Thanks [@joemark0008](https://github.com/joemark0008)! - `PatientTable` gains a `variant` prop (`default`, `plain`, `striped`, `grid`) and a `dense`
  boolean. The classes are exported as `patientTableVariants`; the root carries `data-variant`
  and `data-dense`. Columns and behaviour are the same in every look.

## 0.2.0

### Minor Changes

- [`96a4cbe`](https://github.com/joemark0008/medical-ui-kit/commit/96a4cbe7b05d0b6892bcc224d277381510fa8f58) Thanks [@joemark0008](https://github.com/joemark0008)! - New `AllergyList`: a patient's allergies and intolerances sorted by severity, with
  life-threatening and severe entries made prominent in words and colour, explicit "no known
  allergies" and "not assessed" states, a dense banner mode, `max` with "Show N more", and
  `onSelect`. Also exports `AllergyItem`, `sortAllergies`, `summarizeAllergies` and the
  vocabulary tables.

## 0.1.0

### Minor Changes

- [`2c61ae9`](https://github.com/joemark0008/medical-ui-kit/commit/2c61ae9e4a09bbf49e875d9d5baa3f898ba022b7) Thanks [@joemark0008](https://github.com/joemark0008)! - First release: `PatientBanner`, `PatientTable`, `VitalsCard`, the `medkit` helpers, and the
  compiled `styles.css` and `theme.css`.

- [`77dad25`](https://github.com/joemark0008/medical-ui-kit/commit/77dad256e2b6d1a59d241d083fe43f11e7d1973b) Thanks [@joemark0008](https://github.com/joemark0008)! - `VitalsCard` redesigned as a ruled observation chart: each reading shows a reference-range bar
  with the normal band and a marker in status colour, the reference text, a signed change from
  `previous`, and a sparkline from `history`. Critical readings get a tinted cell; the header
  summarises what is out of range. Exports `RangeBar`, `Sparkline`, `rangeDomain`,
  `rangePosition`, `formatRange`, `formatDelta` and `summarizeVitals`.
