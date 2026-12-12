---
'@joemark0008/medkit': minor
---

New `MedicationListTable`: the table design of the medication list for MAR-style screens,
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
