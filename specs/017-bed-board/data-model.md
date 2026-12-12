# Data model: Bed Board

## `Bed` (medkit-utils)

| Field         | Type           | Notes                                                     |
| ------------- | -------------- | --------------------------------------------------------- |
| `id`          | `string?`      | Key and selection identity.                               |
| `label`       | `string`       | Required. Bed label as the ward calls it.                 |
| `bay`         | `string?`      | Group heading.                                            |
| `status`      | `BedStatus?`   | Defaults from `patient`: occupied when given, else empty. |
| `patient`     | `Patient?`     | Shared patient record.                                    |
| `triageLevel` | `TriageLevel?` | Dense `TriageBadge`.                                      |
| `admittedAt`  | `DateInput?`   | Length of stay against `now`.                             |
| `flags`       | `string[]?`    | Outline badges ("Isolation").                             |
| `note`        | `string?`      | Free text under the tile.                                 |

## `BedStatus`, `bedStatusLabel`

occupied Occupied (neutral) · empty Empty (normal tone) · cleaning Cleaning (muted) · blocked
Blocked (muted) · reserved Reserved (neutral).

## Helpers

- `bedStatusOf(bed)`, `groupBeds(beds, order?) → { bay | null, beds }[]`,
  `summarizeBeds(beds) → counts per status + total`, `formatLengthOfStay(admittedAt, now)` →
  "<1 h" | "N h" | "N d".
