---
'@joemark0008/medkit': minor
---

New `MedicationList`: the current medications on a chart, grouped by status (active, as
needed, held, discontinued) with name, dose, route and frequency per row, then indication,
prescriber and start/stop dates; "High alert" and "Held" in words. `variant` (`default`,
`plain`, `outline`) via `medicationListVariants`, `dense`, `max` with "Show N more", `onSelect`,
`loading` and an explicit empty state; `MedicationItem` and `medicationSig` exported.
`medkit-utils` gains the `Medication` record, `MedicationStatus`, `medicationStatusLabel`,
`medicationStatusOrder` and `groupMedications`.
