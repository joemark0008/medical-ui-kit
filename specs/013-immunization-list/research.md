# Research: Immunization List

## Sort direction per grouping mode

- **Decision**: grouped doses read oldest first (date ascending), pending doses (no `date`)
  last by `dueDate` ascending, then the rest in input order; the flat list reads newest first
  (date descending) with the same undated tail.
- **Rationale**: a series reads in order under its heading ("Dose 1, Dose 2, Dose 3, Due"),
  which is how a vaccination card is printed; a flat list is a log and the latest event
  belongs on top, as the brief says. Both put the pending doses at the end so they close the
  series and never sort among given doses by a due date.
- **Alternatives**: newest first inside groups (rejected: the series reads backwards);
  pending first in the flat list (rejected: inconsistent with the groups, and a due dose has
  no "event" date to sort by).

## What the dose count counts

- **Decision**: the heading counts `given` entries only; with a series size the largest `of`
  among the group's entries gives "2 of 3"; without one, "1 dose", "2 doses" or "None given".
- **Rationale**: refused, due and overdue doses are not doses the patient has had; the count
  must answer "how many has the patient received". "None given" avoids "0 doses".
- **Alternatives**: counting every entry (rejected: a refused dose would inflate the count);
  a separate `series.of` on the group from the consumer (rejected: more props for the same
  information).

## Primary text of a row

- **Decision**: grouped rows lead with `doseLabel`, else "Dose N of M" / "Dose N", else the
  date text, else the vaccine name; flat rows lead with the vaccine name and show the dose label after it.
- **Rationale**: a yearly influenza dose has no series; inventing "Dose 1" would be wrong, and
  the date is the next most useful identifier of the row.
- **Alternatives**: always "Dose" (rejected: empty words); the status word as primary
  (rejected: it is already at the end of the row).

## Date text wording

- **Decision**: a given dose shows its date alone; `due` and `overdue` show "Due <dueDate>";
  refused, contraindicated and not given show their `date` plainly when present. The "N ago"
  (via `formatAge(date, now)`) follows a given date only, in full rows only.
- **Rationale**: the status word already says "Given"; "Due" needs the word because the date
  is in the future or past and must not be read as a date given; "ago" after a due date would
  read as a computed overdue.
- **Alternatives**: "Given 12 Oct 2026" (rejected: duplicates the status word); "in N days" for
  due doses (rejected: inches toward computing overdue).

## Status icons and tones

- **Decision**: `given` `Check` neutral, `due` `Calendar` neutral, `overdue` `CalendarClock`
  abnormal (outline badge with the abnormal classes), `refused` / `contraindicated` /
  `not-given` muted word and muted row text, no icon, no line-through. The status is never
  derived from the dates.
- **Rationale**: the brief fixes the overdue icon; a different calendar shape for `due` keeps
  the two apart by shape; the three declined statuses carry a reason in the note and need no
  icon. Constitution IV: the schedule rule belongs to the consumer.
- **Alternatives**: a `Ban` icon for refused (rejected: visual noise, the word is enough);
  computing overdue from `dueDate < now` (rejected by the constitution).

## Dense look

- **Decision**: `dense` strips the frame and tightens spacing as `problem-list` does; each row
  is one line: primary text, (flat: dose label), date text, status word with icon.
- **Rationale**: the closest clinical-list reference; a side-panel record wants no frame.
- **Alternatives**: keep the frame (as `medication-list`) (rejected: pick one reference and
  match it).

## Header summary

- **Decision**: every non-zero status in `immunizationStatusOrder` as "<n> <lower-case word>"
  joined by " · ".
- **Rationale**: a refused or contraindicated dose is clinically relevant and deserves to be
  visible in the header, not only in its group.

## None and unknown statements

- **Decision**: `none` is a muted `CircleCheck` with "No immunizations recorded" plus
  "Recorded <date> by <name>"; `unknown` is a `CircleAlert` in the abnormal tone with
  "Immunization history not available"; an empty list without a status is `unknown`.
- **Rationale**: as `problem-list`; a missing history must never pass for a clean one.

## Cap

- **Decision**: `max` counts entries across groups in display order; the first groups fill
  first; a `for` loop builds the visible groups (the `react-hooks/immutability` rule rejects
  reassigning a closure variable inside `.map`).
- **Rationale**: as `problem-list` and `encounter-timeline`.
