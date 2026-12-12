---
'@joemark0008/medkit': minor
---

New `ImmunizationList`: a patient's vaccination record for the chart summary, school and travel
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
