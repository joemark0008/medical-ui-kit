---
'@joemark0008/medkit': minor
---

`ScheduleGrid`: a day schedule on a CSS grid with a time axis and one column per clinician, room or device; appointments as blocks named by patient, type, time range and status word, overlapping blocks split into lanes, free slots bookable as "Book <resource> at <time>", a Now line, cancelled and no-show blocks muted with the word; default/plain/striped looks, dense (15-minute slots) and loading. Pure `layoutBlocks`, `parseClock`, `clockOf` and `slotInstant` helpers are exported.
