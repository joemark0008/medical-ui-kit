# Data model: Medication List

## `Medication` (medkit-utils)

| Field        | Type                | Notes                                               |
| ------------ | ------------------- | --------------------------------------------------- |
| `id`         | `string?`           | Key and selection identity.                         |
| `name`       | `string`            | Required. Shown verbatim.                           |
| `dose`       | `string?`           | With unit, verbatim ("500 mg", "2 puffs").          |
| `route`      | `string?`           | Verbatim ("PO", "IV", "Subcut").                    |
| `frequency`  | `string?`           | Verbatim ("twice daily", "q8h").                    |
| `indication` | `string?`           | Shown as "for <indication>".                        |
| `prescriber` | `string?`           |                                                     |
| `startDate`  | `DateInput?`        | "Started 12 Apr 2026".                              |
| `stopDate`   | `DateInput?`        | "Stopped 20 Apr 2026".                              |
| `status`     | `MedicationStatus?` | Defaults to `active`.                               |
| `highAlert`  | `boolean?`          | The record's flag; shown as the words "High alert". |
| `note`       | `string?`           | Reason held/discontinued, PRN reason, free text.    |

## `MedicationStatus`, `medicationStatusLabel`, `medicationStatusOrder` (medkit-utils)

| Status         | Word         | Tone     |
| -------------- | ------------ | -------- |
| `active`       | Active       | neutral  |
| `prn`          | As needed    | neutral  |
| `held`         | Held         | abnormal |
| `discontinued` | Discontinued | muted    |

`medicationStatusOrder = ['active', 'prn', 'held', 'discontinued']` is the group order.

## `groupMedications(medications, order?)` (medkit-utils)

Returns `{ status, medications }[]`: one entry per status in `order` that has at least one
medication, input order kept within a group; a missing status counts as `active`.
