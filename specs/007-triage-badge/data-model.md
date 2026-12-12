# Data model: Triage Badge

## `TriageLevel` (medkit-utils)

`1 | 2 | 3 | 4 | 5`. `triageLevels` lists them in order for iteration.

## `triageLevelLabel` (medkit-utils)

| Level | Default word (ESI) |
| ----- | ------------------ |
| 1     | Resuscitation      |
| 2     | Emergent           |
| 3     | Urgent             |
| 4     | Less urgent        |
| 5     | Non-urgent         |

## `triageLevelStatus` (medkit-utils)

| Level | Status   |
| ----- | -------- |
| 1     | critical |
| 2     | critical |
| 3     | abnormal |
| 4     | normal   |
| 5     | normal   |

`TriageStatus = 'critical' | 'abnormal' | 'normal'`. Presentation default, editable in place.

## `TriageScale` (triage-badge)

| Field    | Type                                   | Default            |
| -------- | -------------------------------------- | ------------------ |
| `name`   | `string`                               | `"ESI"`            |
| `labels` | `Partial<Record<TriageLevel, string>>` | `triageLevelLabel` |

Derived values: `word = scale.labels?.[level] ?? triageLevelLabel[level]`,
`name = scale.name || 'ESI'`, `status = triageLevelStatus[level]`.
