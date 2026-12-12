# Research: Appointment Card

## The status is the record's

- **Decision**: the status word comes from `appointmentStatusLabel[appointment.status ??
'scheduled']`; the card never compares `start` to the current time, so there is no "late",
  "overdue" or "now" state, and `now` is used only for the patient's age.
- **Rationale**: constitution IV. Whether a patient is late depends on arrival records, grace
  periods and local policy the card cannot know; an inferred state would silently disagree
  with the schedule system.
- **Alternatives**: an `overdue` flag computed from `now` (rejected: an operational decision
  inside a presentation item); a `late` status value (rejected for now: it is not in the
  roadmap vocabulary; a consumer can add one to the table after `shadcn add`).

## Time line: end time and duration

- **Decision**: "12 Dec 2026, 08:30 – 09:00 (30 min)". The end is the time of day when it is
  on the same calendar day (in the display zone) as the start, else the full date and time.
  Dense shows "08:30 – 09:00". `formatTime` is added to `medkit-utils` for the time-of-day
  part; `formatDuration` for the span.
- **Rationale**: a schedule reads end times, a portal reads durations; both fit one line. A
  time-only end for an overnight slot would be misleading, hence the day check. One helper for
  the time of day keeps locale and zone handling in one place.
- **Alternatives**: `Intl.DateTimeFormat.formatRange` (rejected: output varies by ICU build
  and locale, hard to test); duration only (rejected: a receptionist needs the end time).

## Durations

- **Decision**: `formatDuration` floors to whole minutes; "0 min" for a zero or negative span;
  "1 h" when there is no remainder; "1 h 15 min" otherwise; no day unit.
- **Rationale**: appointment slots are whole minutes; clamping instead of throwing keeps a card
  with a data error on screen; invalid dates still throw through `toDate` like every other
  helper, and the card catches that to show the raw value.

## Status tones

- **Decision**: `checked-in` and `in-progress` are the active tone (medkit-normal border, tint
  and text); `cancelled` and `no-show` are muted, and the card's text is muted with them;
  `scheduled`, `confirmed` and `completed` are neutral (a plain outline badge). No tone for a
  "late" state.
- **Rationale**: the medkit palette has three clinical tones; "something is happening now" maps
  to normal/positive, "nothing happened" to muted. `completed` stays readable because the
  visit's record is still of interest. Every tone sits next to its word.
- **Alternatives**: `completed` muted (rejected: it reads as a failed slot); `no-show` in the
  abnormal tone (rejected: it is an operational fact, not a clinical warning).

## Patient line and acuity

- **Decision**: a compact identity line (avatar initials, name, MRN, age, sex) rather than
  embedding `patient-card`; `triageLevel` renders a dense `TriageBadge` next to the name.
  `hidePatient` or a missing patient removes the line; the accessible name falls back to the
  type, then "Appointment".
- **Rationale**: a card inside a card would nest two sections and two actions slots; the
  identity line is what a schedule shows. The triage badge is a MedKit item, so it is a
  registry dependency (`@medkit/triage-badge`) imported as `@/components/triage-badge`, the
  first item-to-item dependency in the registry.
- **Alternatives**: a `patient` slot (rejected: the consumer would re-implement the identity
  line); the triage level as a plain badge inside the card (rejected: duplicates the item).

## Dense row

- **Decision**: one row: time of day (start – end), patient name or type, the modality icon
  with a hidden word, the status badge, the actions. Facts, MRN, age and sex are dropped.
- **Rationale**: a check-in desk scans dozens of rows; time, who and status are what it needs,
  and the modality icon tells a video visit from a walk-in without opening the card.

## Variants

- **Decision**: the same three looks and classes as `patient-card` (`default` framed, `plain`,
  `outline`) and the same `dense` spacing.
- **Rationale**: the two cards sit on the same screens (a worklist shows both); identical
  looks make them read as one system.
