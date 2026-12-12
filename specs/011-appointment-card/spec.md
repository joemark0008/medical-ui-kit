# Feature Specification: Appointment Card

**Feature Branch**: `011-appointment-card`

**Created**: 2026-12-12

**Status**: Implemented

**Input**: ROADMAP.md phase 2, row 5: "appointment-card (workflow): one appointment: patient,
provider, start/end, location, modality (in person/video/phone), type, status (scheduled ...
no-show); actions slot; whole card selectable. Shared type `Appointment` in `medkit-utils`."
Built like `patient-card` (a selectable card with an actions slot, `variant`, `dense` and
`loading`) with the patient shown as a compact identity line on the shared `Patient` record and
an optional acuity badge through `triage-badge`.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Read one appointment on a clinic schedule (Priority: P1)

A receptionist or clinician scanning a half-day clinic list wants each appointment to read in
one glance: when it starts and ends (or how long it lasts), what it is ("Follow-up", "New
patient"), how it takes place (in person, by video, by phone), where (clinic or room), with
whom (provider and role), why (the reason), and who the patient is (name, MRN, age and sex),
with the patient's acuity when the ward records one.

**Why this priority**: the card exists to show one appointment; every other behaviour builds on
these facts being present and readable.

**Independent Test**: render one fictional appointment with every field set; check the time
line, the status word, each fact with its label, the patient line and the acuity badge; render
one with only `start` and check nothing else is shown as a blank.

**Acceptance Scenarios**:

1. **Given** an appointment with `start` and `end`, **When** the card renders, **Then** the time
   line reads the start date and time, the end time and the duration in words ("12 Dec 2026,
   08:30 – 09:00 (30 min)"); with `start` only it reads the start date and time alone.
2. **Given** `type`, `modality`, `location`, `provider` (name and role), `reason` and `note`,
   **When** the card renders, **Then** each appears as a labelled fact ("Type", "Modality",
   "Location", "Provider", "Reason", "Note") and the provider reads "name, role"; missing facts
   are left out, not shown as blanks.
3. **Given** `modality`, **When** the card renders, **Then** the modality reads as a word ("In
   person", "Video", "Phone") with an icon beside it, never the icon alone.
4. **Given** a `patient` record, **When** the card renders, **Then** the patient line shows the
   initials, the name, the MRN, the age (from the date of birth and `now`) and the sex word.
5. **Given** a patient with `triageLevel`, **When** the card renders, **Then** the acuity badge
   (level number and word) appears beside the patient name; without it no badge appears.
6. **Given** `hidePatient`, **When** the card renders, **Then** no patient line and no patient
   name appear anywhere in the card, including its accessible name.
7. **Given** `timeZone`, **When** times render, **Then** they are formatted in that zone so
   the output is stable in tests and snapshots.

---

### User Story 2 - See the status without colour (Priority: P1)

Everyone on the schedule must tell at a glance which appointments are still to come, which
patients have arrived or are being seen, and which slots are gone (cancelled, no-show,
completed), on any display and with any vision. The status is the record's own: the card never
infers "late" or "overdue" from the clock.

**Why this priority**: the constitution forbids colour-only status and clinical or operational
inference by the item.

**Independent Test**: render a card for each of the seven statuses; check the word, the tone
and the `data-status` attribute; render a scheduled appointment whose start lies in the past
and check it still reads "Scheduled".

**Acceptance Scenarios**:

1. **Given** each status, **When** the card renders, **Then** the status word appears
   ("Scheduled", "Confirmed", "Checked in", "In progress", "Completed", "Cancelled", "No-show")
   and the root carries `data-status`; a missing status reads "Scheduled".
2. **Given** `checked-in` or `in-progress`, **When** the card renders, **Then** the status word
   is in the normal (active) tone; `scheduled`, `confirmed` and `completed` are neutral;
   `cancelled` and `no-show` are muted and the card's text reads muted with the word, never
   struck through.
3. **Given** a `scheduled` appointment with a `start` before `now`, **When** the card renders,
   **Then** it still reads "Scheduled" and gains no "late" or "overdue" word or tone.

---

### User Story 3 - Open and act on an appointment (Priority: P2)

A check-in clerk clicks or keys through the list to open an appointment, and uses the buttons
on the card (Check in, Reschedule, Join for a video visit) without opening it by accident. A
patient on the portal sees the same card without their own identity repeated.

**Independent Test**: render with `onSelect` and check click, Enter and Space report the
appointment and the card is a focusable button; render with `actions` holding a button and
check that clicking it or pressing Enter on it does not select the card.

**Acceptance Scenarios**:

1. **Given** `onSelect`, **When** the card is clicked or focused and Enter or Space is pressed,
   **Then** the handler receives the appointment; the card has the button role, is focusable
   and shows a focus ring; without `onSelect` it is static with no role.
2. **Given** `actions` with a button, **When** the button is clicked or activated by keyboard,
   **Then** the button's own handler runs and `onSelect` is not called.
3. **Given** `modality: 'video'` and an `actions` slot holding a "Join" link or button,
   **When** the card renders, **Then** the slot appears at the end of the header row.

---

### User Story 4 - Fit the card to the screen (Priority: P2)

The consumer fits the card as a framed card, a plain embed or an outline, and in a long
schedule list switches to one row per appointment (time, patient, status) without losing any
status word.

**Independent Test**: render each variant with the same data and check the words and roles are
identical and the root reports the variant; render dense and check the facts and patient
details are dropped while the time, patient name, status word and actions stay; render
`loading` and check placeholders, busy state and no appointment text.

**Acceptance Scenarios**:

1. **Given** each of `default`, `plain`, `outline`, **When** the card renders, **Then** the time
   line, status word, facts and patient line are identical and the root reports the variant.
2. **Given** `dense`, **When** the card renders, **Then** it is one row with the start and end
   time (time of day only), the patient name (or the type when the patient is hidden), the
   modality icon with its word for screen readers, the status word and the actions; the facts
   list, MRN, age and sex are left out.
3. **Given** `loading`, **When** the card renders, **Then** placeholder shapes show, the card is
   marked busy, labelled "Loading appointment", shows no appointment text and is not a button
   even with `onSelect`.
4. **Given** `className` and other attributes, **When** the card renders, **Then** they are
   merged and forwarded to the root.

---

### Edge Cases

- A malformed `start` (not a date) is shown verbatim with no end time or duration rather than
  "Invalid Date" or "NaN", and the card still renders its other facts.
- An `end` before `start` shows the end time and a duration of "0 min"; the card does not
  reorder the times.
- An `end` on a later calendar day (in the display zone) shows the full date and time of the
  end, not only the time of day.
- A patient with a malformed `dateOfBirth` shows the name and MRN with no age.
- A `provider` without a role reads the name alone, no trailing comma.
- No `patient` and `hidePatient` are equivalent for the patient line; the accessible name then
  falls back to the type, or to "Appointment" when there is no type.
- `actions` is rendered in the loading state too, so a list keeps its layout while loading.
- `dense` with `hidePatient` and no `type` shows the time, modality and status only.
- `formatDuration` of exactly 60 minutes reads "1 h", of 75 minutes "1 h 15 min", of 0 or a
  negative span "0 min"; seconds are dropped (rounded down to whole minutes).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The shared utilities MUST export an `Appointment` record (id, start, end, status
  defaulting to `scheduled`, modality, type, reason, location, provider `{ name, role }`,
  patient as the shared `Patient` plus an optional `triageLevel`, note), an
  `AppointmentStatus` type (`scheduled`, `confirmed`, `checked-in`, `in-progress`, `completed`,
  `cancelled`, `no-show`), an editable `appointmentStatusLabel` word table, an
  `AppointmentModality` type (`in-person`, `video`, `phone`), an editable
  `appointmentModalityLabel` word table, `formatDuration(start, end)` and `formatTime(value,
locale, timeZone)`, each with tests.
- **FR-002**: `formatDuration` MUST return whole minutes ("30 min"), whole hours ("1 h") or
  both ("1 h 15 min"), rounding seconds down, and "0 min" for a zero or negative span; it MUST
  reject an invalid date the way the other date helpers do.
- **FR-003**: `formatTime` MUST return the time of day ("08:30") in the given zone, matching
  the time part of `formatDateTime`.
- **FR-004**: The item MUST render a `section` whose accessible name is the patient name (or the
  type, or "Appointment") followed by the start date and time, with `data-slot`, `data-variant`,
  `data-dense` and `data-status` on the root.
- **FR-005**: The time line MUST show the start through the shared `formatDateTime` with the
  `timeZone` prop; with `end` it MUST add the end time of day (or its full date and time when
  on another day) and the duration from `formatDuration`.
- **FR-006**: The status word MUST come from `appointmentStatusLabel`; `checked-in` and
  `in-progress` MUST use the normal tone, `cancelled` and `no-show` the muted tone with the
  card text muted, the rest neutral; the item MUST NOT derive any status from the current
  time.
- **FR-007**: The facts MUST render as a description list with the labels Type, Modality,
  Location, Provider, Reason and Note, in that order, each only when present; the modality
  MUST carry an icon and its word from `appointmentModalityLabel`.
- **FR-008**: The patient line MUST show the initials (avatar fallback), the name, the MRN, the
  age via the shared `formatAge` with `now`, the sex word, and the acuity badge from the
  `triage-badge` item when `triageLevel` is set; `hidePatient` or no patient MUST omit the line.
- **FR-009**: `onSelect` MUST make the root a focusable button (click, Enter, Space) with a
  visible focus ring; `actions` MUST render at the end of the header row and MUST never trigger
  `onSelect`.
- **FR-010**: `variant` (`default`, `plain`, `outline`) MUST come from an exported
  `appointmentCardVariants` map; `dense` MUST be a separate boolean that reduces the card to
  one row (time of day, patient name or type, modality icon with hidden word, status, actions);
  variants MUST NOT change words, semantics or behaviour.
- **FR-011**: `loading` MUST render placeholder shapes, mark the root busy and label it
  "Loading appointment", without the button role.
- **FR-012**: `className` MUST be merged and other props forwarded to the root.
- **FR-013**: The registry entry MUST depend on `@medkit/triage-badge`, `@medkit/medkit-utils`,
  `@medkit/medkit-theme` and the `avatar`, `badge`, `skeleton` and `button` primitives.
- **FR-014**: Demo data MUST be fictional. The item ships with tests, a registry entry, a docs
  page with a demo, an npm export, a changeset, a README row and a roadmap status update.

### Key Entities

- **Appointment**: one scheduled encounter slot (see FR-001). `status` and `modality` are the
  record's words; the patient is the shared `Patient` record plus `triageLevel`.
- **AppointmentStatus**: scheduled | confirmed | checked-in | in-progress | completed |
  cancelled | no-show.
- **AppointmentModality**: in-person | video | phone.

## Success Criteria _(mandatory)_

- **SC-001**: In a monochrome rendering, a reader can tell the status and the modality of every
  appointment from words alone.
- **SC-002**: A screen-reader user hears, for each card, who and when, then the status word,
  each fact with its label, and the patient's acuity as a level and word.
- **SC-003**: Switching the card between its three looks needs one prop and changes no word or
  behaviour; the one-row schedule form needs one more.
- **SC-004**: An appointment never gains a status it does not carry, whatever the current time.
- **SC-005**: Installing the item from the registry into a fresh shadcn project pulls in the
  triage badge and succeeds with no manual edits.

## Assumptions

- The time line shows both the end time and the duration when `end` is given ("08:30 – 09:00
  (30 min)"): the end time is what a schedule reads, the duration is what a portal reads, and
  both fit on one line. The end time is the time of day only when it falls on the same
  calendar day as the start in the display zone; otherwise the full date and time.
- `formatTime` is added to `medkit-utils` beside `formatDateTime` so the end time and the dense
  row use the same locale and zone handling; it is a one-line helper with tests.
- `formatDuration` rounds seconds down and clamps a negative span to "0 min" rather than
  throwing, so a card with a data error still renders; invalid dates throw like `formatDate`,
  and the card catches that and shows the raw value.
- `completed` is neutral (not muted): the visit happened and its record stays readable.
  `cancelled` and `no-show` mute the card because the slot did not happen.
- The sex word uses the same table as `patient-card`, exported as `appointmentSexLabel` so the npm
  bundle (which re-exports every item) has no duplicate name (a local copy in the item, the second
  user; the constitution defers a shared table until a third item needs it).
- Dense keeps the modality as an icon with a hidden word, beyond the brief's "time, patient,
  status", because a check-in desk needs to tell a video visit from a walk-in without opening
  the card; it costs no width.
- The accessible name falls back to the type, then to "Appointment", when the patient is hidden
  or absent, so portal cards still announce what they are.
- The `triage-badge` item is a registry dependency (`@medkit/triage-badge`) imported as
  `@/components/triage-badge`; the badge renders dense next to the patient name.
- No `selected` prop: like `patient-card`, selection state is the consumer's (they can pass
  `aria-current` or a class); `onSelect` only reports.
