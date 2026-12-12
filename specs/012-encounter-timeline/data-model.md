# Data model: Encounter Timeline

## `Encounter` (medkit-utils)

| Field       | Type                  | Notes                                                     |
| ----------- | --------------------- | --------------------------------------------------------- |
| `id`        | `string?`             | Key and selection identity.                               |
| `kind`      | `EncounterKind`       | Required. Shown as an icon and a word.                    |
| `at`        | `DateInput`           | Required. Grouped by day and shown as a time in the zone. |
| `title`     | `string`              | Required. Verbatim ("Outpatient visit · Cardiology").     |
| `summary`   | `string?`             | Free text, clamped to two lines.                          |
| `location`  | `string?`             | Ward, clinic or site, verbatim.                           |
| `clinician` | `EncounterClinician?` | `{ name: string; role?: string }`, read "name, role".     |
| `status`    | `EncounterStatus?`    | Shown as a word only when given.                          |
| `flagged`   | `boolean?`            | The consumer's flag, shown as "Needs attention".          |
| `tags`      | `string[]?`           | Outline badges, verbatim, in order.                       |

## `EncounterKind`, `encounterKindLabel`, icon (item `encounterKindIcon`)

| Kind         | Word       | Icon           |
| ------------ | ---------- | -------------- |
| `visit`      | Visit      | `Stethoscope`  |
| `admission`  | Admission  | `BedDouble`    |
| `discharge`  | Discharge  | `LogOut`       |
| `procedure`  | Procedure  | `Syringe`      |
| `result`     | Result     | `FlaskConical` |
| `note`       | Note       | `FileText`     |
| `medication` | Medication | `Pill`         |
| `imaging`    | Imaging    | `ScanLine`     |
| `referral`   | Referral   | `Send`         |
| `other`      | Other      | `Circle`       |

`encounterKinds` lists them in that order for filters, demos and tests.

## `EncounterStatus`, `encounterStatusLabel`, tone (item `encounterStatusTone`)

| Status        | Word        | Tone                   |
| ------------- | ----------- | ---------------------- |
| `planned`     | Planned     | neutral                |
| `in-progress` | In progress | active (medkit-normal) |
| `completed`   | Completed   | neutral                |
| `cancelled`   | Cancelled   | muted; row text muted  |

`encounterStatuses` lists them in that order.

## `EncounterDayGroup` and `groupEncountersByDay` (medkit-utils)

- `groupEncountersByDay(encounters, order = 'desc', timeZone?)` →
  `{ day: string; label: string; encounters: Encounter[] }[]`.
- `day`: YYYY-MM-DD in the zone; `label`: "12 Dec 2026" in the zone.
- Groups and events within them sorted by instant in `order`; ties keep input order.
- Events whose `at` is not a date: one trailing group `{ day: 'unknown', label: 'Date unknown' }`.
- Empty input → `[]`.

## Item types

- `EncounterTimelineVariant`: `default` | `plain`.
- `EncounterOrder`: `desc` | `asc`.
- `EncounterTimelineProps`: `encounters`, `order`, `timeZone`, `filter`, `max`, `onSelect`,
  `title`, `actions`, `emptyMessage`, `loading`, `loadingRows`, `variant`, `dense`,
  `className`, rest of `ComponentProps<typeof Card>` (without `title` and `onSelect`).
- `EncounterItemProps`: `encounter`, `dense`, `timeZone`, `onSelect`, rest of
  `ComponentProps<'li'>` (without `onSelect`).
