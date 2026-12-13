---
'@joemark0008/medkit': minor
---

encounter-timeline-table: table design of the encounter timeline. The same Encounter record as a compact ruled table for audit-heavy review: one row per event (time, kind with icon and word, title, clinician and location, status in words, "Needs attention" flag) under a row header per day, newest or oldest first, with kind filter, "Show N more" cap and selectable titles; default, plain and striped looks, dense, loading and empty states. encounter-timeline now exports `encounterTime`.
