---
'@joemark0008/medkit': minor
---

New `EncounterTimeline`: a patient's history as a vertical timeline for the chart overview and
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
