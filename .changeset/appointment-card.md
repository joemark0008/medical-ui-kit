---
'@joemark0008/medkit': minor
---

New `AppointmentCard`: one appointment for clinic schedules, patient portals, check-in desks and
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
