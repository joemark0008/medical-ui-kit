# Data model: Vitals Chart

## `VitalPoint` (vitals-chart)

| Field    | Type           | Notes                                        |
| -------- | -------------- | -------------------------------------------- |
| `at`     | `DateInput`    | Required; points are sorted by it.           |
| `value`  | `number`       | Required; single number (no blood pressure). |
| `status` | `VitalStatus?` | Overrides the range assessment.              |

## `AssessedPoint` (derived)

`VitalPoint & { t: number; status: VitalStatus; word: string | null }` from `assessPoints`.

## Reused from vitals-card

`VitalRange`, `VitalDefinition`, `vitalDefinitions`, `assessVital`, `statusLabel`,
`formatVitalValue`, `formatRange`.
