# Data model: Appointment Card

## `Appointment` (medkit-utils)

| Field      | Type                   | Notes                                                    |
| ---------- | ---------------------- | -------------------------------------------------------- |
| `id`       | `string?`              | Key and selection identity.                              |
| `start`    | `DateInput`            | Required. Shown through `formatDateTime` / `formatTime`. |
| `end`      | `DateInput?`           | End time of day (or full date-time) and duration.        |
| `status`   | `AppointmentStatus?`   | Defaults to `scheduled`. Shown as a word.                |
| `modality` | `AppointmentModality?` | Shown as an icon and a word.                             |
| `type`     | `string?`              | Free text ("Follow-up", "New patient"), verbatim.        |
| `reason`   | `string?`              | Free text, verbatim.                                     |
| `location` | `string?`              | Clinic or room, verbatim.                                |
| `provider` | `AppointmentProvider?` | `{ name: string; role?: string }`, read "name, role".    |
| `patient`  | `AppointmentPatient?`  | The shared `Patient` plus `triageLevel?: TriageLevel`.   |
| `note`     | `string?`              | Free text, verbatim.                                     |

## `AppointmentStatus`, `appointmentStatusLabel`, tone (item)

| Status        | Word        | Tone (item `appointmentStatusTone`) |
| ------------- | ----------- | ----------------------------------- |
| `scheduled`   | Scheduled   | neutral                             |
| `confirmed`   | Confirmed   | neutral                             |
| `checked-in`  | Checked in  | active (medkit-normal)              |
| `in-progress` | In progress | active (medkit-normal)              |
| `completed`   | Completed   | neutral                             |
| `cancelled`   | Cancelled   | muted; card text muted              |
| `no-show`     | No-show     | muted; card text muted              |

`appointmentStatuses` lists them in that order for demos and tests.

## `AppointmentModality`, `appointmentModalityLabel`, icon (item)

| Modality    | Word      | Icon (item `modalityIcon`) |
| ----------- | --------- | -------------------------- |
| `in-person` | In person | `Hospital`                 |
| `video`     | Video     | `Video`                    |
| `phone`     | Phone     | `Phone`                    |

## Helpers (medkit-utils)

- `formatTime(value, locale = 'en-GB', timeZone?)`: "08:30"; the time part of
  `formatDateTime`.
- `formatDuration(start, end)`: whole minutes, floored; "0 min" for zero or negative; "45 min",
  "1 h", "1 h 15 min". Invalid dates throw `RangeError` through `toDate`.

## Item types

- `AppointmentCardVariant`: `default` | `plain` | `outline`.
- `AppointmentCardProps`: `appointment`, `now`, `timeZone`, `hidePatient`, `onSelect`,
  `actions`, `loading`, `variant`, `dense`, `className`, rest of `ComponentProps<'section'>`
  (without `onSelect`).
