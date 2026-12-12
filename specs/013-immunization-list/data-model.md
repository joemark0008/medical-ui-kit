# Data model: Immunization List

## `Immunization` (medkit-utils)

| Field            | Type                  | Notes                                                                 |
| ---------------- | --------------------- | --------------------------------------------------------------------- |
| `id`             | `string?`             | Key and selection identity.                                           |
| `vaccine`        | `string`              | Required. Group heading, verbatim ("Hepatitis B", "MMR").             |
| `date`           | `DateInput?`          | Date given (or recorded, for the declined statuses). Sort key.        |
| `dueDate`        | `DateInput?`          | Shown as "Due <date>" for `due` and `overdue`; sort key when undated. |
| `status`         | `ImmunizationStatus?` | Defaults to `given`. The record's word; never derived from dates.     |
| `series`         | `ImmunizationSeries?` | `{ dose: number; of?: number }` → "Dose 2 of 3" / "Dose 2".           |
| `doseLabel`      | `string?`             | Free text shown instead of the series ("Booster", "2026–27 season").  |
| `site`           | `string?`             | Free text ("Left deltoid").                                           |
| `route`          | `string?`             | Free text ("IM", "Oral").                                             |
| `lot`            | `string?`             | Verbatim, monospace, prefixed "Lot ".                                 |
| `manufacturer`   | `string?`             | Verbatim.                                                             |
| `administeredBy` | `string?`             | Shown as "by <name>".                                                 |
| `note`           | `string?`             | Reason refused / contraindicated, or any free text.                   |

## `ImmunizationStatus`, `immunizationStatusLabel`, icon and tone (item)

| Status            | Word            | Icon            | Tone                  |
| ----------------- | --------------- | --------------- | --------------------- |
| `given`           | Given           | `Check`         | neutral               |
| `due`             | Due             | `Calendar`      | neutral               |
| `overdue`         | Overdue         | `CalendarClock` | abnormal (badge)      |
| `refused`         | Refused         | none            | muted; row text muted |
| `contraindicated` | Contraindicated | none            | muted; row text muted |
| `not-given`       | Not given       | none            | muted; row text muted |

`immunizationStatuses` and `immunizationStatusOrder` list them in that order (one list, two
names: `immunizationStatusOrder` is the summary order the brief names; `immunizationStatuses`
matches the other vocabularies' naming for demos and tests).

## `ImmunizationGroup` and `groupImmunizations` (medkit-utils)

- `groupImmunizations(entries)` → `{ vaccine: string; entries: Immunization[]; given: number;
of?: number }[]`.
- Groups in order of first appearance of the trimmed `vaccine`.
- Entries: dated (`immunizationDate` not null) by `date` ascending; then undated by `dueDate`
  ascending; then the rest; ties keep input order.
- `given`: entries whose status is `given` (missing = given). `of`: the largest `series.of`,
  or absent.
- Empty input → `[]`.

## `ImmunizationSummary` and `summarizeImmunizations` (medkit-utils)

- `summarizeImmunizations(entries)` → `Record<ImmunizationStatus, number>`, every status
  present (zero when absent), a missing status counted as `given`.

## `sortImmunizations` and `immunizationDate` (medkit-utils)

- `sortImmunizations(entries, order = 'asc')` → a new array: dated by `date` in `order`, then
  undated by `dueDate` ascending, then the rest; ties keep input order. `groupImmunizations`
  uses it ascending; the item's flat mode uses it descending.

- `immunizationDate(entry)` → the `Date` of `entry.date`, or `null` when missing or invalid
  (never throws, so one bad record does not blank the list).

## Item types

- `ImmunizationListVariant`: `default` | `plain` | `striped`.
- `ImmunizationListStatus`: `known` | `none` | `unknown`.
- `ImmunizationStatusTone`: `neutral` | `abnormal` | `muted`.
- `ImmunizationListProps`: `immunizations`, `status`, `groupBy` (`vaccine` | `none`), `max`,
  `onSelect`, `title`, `actions`, `loading`, `loadingRows`, `recordedAt`, `recordedBy`, `now`,
  `variant`, `dense`, `className`, rest of `ComponentProps<typeof Card>` (without `title` and
  `onSelect`).
- `ImmunizationItemProps`: `immunization`, `showVaccine` (flat mode), `dense`, `striped`,
  `onSelect`, `now`, rest of `ComponentProps<'li'>` (without `onSelect`).
