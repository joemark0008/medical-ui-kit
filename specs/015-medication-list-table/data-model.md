# Data model: Medication List (table design)

## `Medication` (medkit-utils, unchanged)

Shared with `medication-list` since spec 008: `id`, `name`, `dose`, `route`, `frequency`,
`indication`, `prescriber`, `startDate`, `stopDate`, `status` (`MedicationStatus`, default
`active`), `highAlert`, `note`. Vocabulary: `medicationStatusLabel`, `medicationStatusOrder`,
`groupMedications`. Nothing is added or changed for this item.

## `MedicationTableColumn` (item)

| Id           | Header     | Cell                                                                       | Hideable |
| ------------ | ---------- | -------------------------------------------------------------------------- | -------- |
| `medication` | Medication | name; "High alert" badge; note under the name (not dense)                  | no       |
| `dose`       | Dose       | `dose` verbatim or dash "No dose"                                          | yes      |
| `route`      | Route      | `route` verbatim or dash "No route"                                        | yes      |
| `frequency`  | Frequency  | `frequency` verbatim or dash "No frequency"                                | yes      |
| `indication` | Indication | `indication` or dash "No indication"; off by default when dense            | yes      |
| `prescriber` | Prescriber | `prescriber` or dash "No prescriber"                                       | yes      |
| `startDate`  | Started    | `formatDate(startDate)` or dash "No start date"                            | yes      |
| `stopDate`   | Stopped    | `formatDate(stopDate)` or dash "No stop date"                              | yes      |
| `status`     | Status     | `medicationStatusLabel[status]`; held: icon + abnormal; discontinued muted | no       |

`medicationTableColumns` lists the ids in this order; `medicationTableColumnLabel` holds the
header words. An Actions column (header "Actions", visually hidden) follows when
`renderActions` is given.

## `MedicationListTableSort`

`{ key: 'name' | 'startDate' | 'stopDate' | 'status'; direction: 'asc' | 'desc' }`.
`sortMedications(medications, sort?)` returns a new array (the input when no sort); names by
`localeCompare` (numeric); dates by time with missing dates last in both directions; status
by index in `medicationStatusOrder`.

## `MedicationListTableStatus`

`'known' | 'none' | 'unknown'`, default `known`. Affects only the empty row:

| Value     | Empty row                                                  |
| --------- | ---------------------------------------------------------- |
| `known`   | `emptyMessage` ("No medications"), muted                   |
| `none`    | "No current medications", muted                            |
| `unknown` | "Medications not reconciled", abnormal tone, `CircleAlert` |

`medicationListTableStatusMessage` holds the two words so a site can edit them.
