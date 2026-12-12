# Data model: Lab Result Table

## `LabResult` (medkit-utils)

| Field         | Type                | Notes                                                        |
| ------------- | ------------------- | ------------------------------------------------------------ |
| `id`          | `string?`           | Key and selection identity.                                  |
| `test`        | `string`            | Required. Test name, verbatim.                               |
| `code`        | `string?`           | Short code ("HGB", "2345-7"), verbatim, never interpreted.   |
| `value`       | `number \| string`  | Required. Numbers are formatted; strings shown verbatim.     |
| `unit`        | `string?`           | Shown after a numeric value.                                 |
| `range`       | `LabRange?`         | `text` is shown; bounds are for the consumer's own flagging. |
| `flag`        | `LabFlag?`          | The record's flag; shown as a word. Missing: no word.        |
| `status`      | `LabResultStatus?`  | Defaults to `final`. Shown as a word when not final.         |
| `collectedAt` | `DateInput?`        | Shown in the Collected column and the panel heading.         |
| `resultedAt`  | `DateInput?`        | "Resulted <time>" under the collected time (not dense).      |
| `previous`    | `number \| string?` | Signed change shown when both it and `value` are numbers.    |
| `note`        | `string?`           | Under the test name (not dense).                             |
| `panel`       | `string?`           | Group name; results without one go under "Other results".    |
| `specimen`    | `string?`           | Shown in the panel heading ("Venous blood").                 |
| `lab`         | `string?`           | Reporting lab, shown in the panel heading.                   |

## `LabRange`

`{ low?: number; high?: number; text?: string }`. `formatLabRange` shows `text` verbatim,
else "low–high" / "≥ low" / "≤ high", else `null`.

## `LabFlag`, `labFlagLabel`, `labFlagStatus`

| Flag            | Word          | Tone (`LabFlagStatus`) |
| --------------- | ------------- | ---------------------- |
| `normal`        | Normal        | normal                 |
| `low`           | Low           | abnormal               |
| `high`          | High          | abnormal               |
| `critical-low`  | Critical low  | critical               |
| `critical-high` | Critical high | critical               |
| `abnormal`      | Abnormal      | abnormal               |

## `LabResultStatus`, `labResultStatusLabel`

| Status        | Word        | Shown?                        |
| ------------- | ----------- | ----------------------------- |
| `final`       | Final       | no (the norm)                 |
| `preliminary` | Preliminary | yes, beside the test name     |
| `corrected`   | Corrected   | yes                           |
| `cancelled`   | Cancelled   | yes; row muted, flag withheld |

## `LabPanel` (medkit-utils)

`{ name: string | null; collectedAt?: DateInput; specimen?: string; lab?: string; results:
LabResult[] }`. `groupLabResults(results)` builds them in order of first appearance, the
`null` panel last, each heading fact taken from the first result in the panel that has it.

## Helpers (medkit-utils)

- `flagLabResult(value, range): LabFlag | undefined` — `low` below `low`, `high` above
  `high`, `normal` inside the inclusive bounds; `undefined` for a string value or no numeric
  bound. Opt-in for consumers; the table never calls it.
- `formatLabValue(value): string` — numbers with up to three fraction digits, strings verbatim.
- `formatLabDelta(value, previous): string | null` — "+0.8", "−1.2", "±0"; `null` unless both
  are numbers.

## Item types

- `LabResultTableSortKey`: `test` | `value` | `collectedAt`; `LabResultTableSort`: `{ key,
direction }`. `sortLabResults(results, sort?)`: strings after numbers on `value`, missing
  `collectedAt` last, in both directions; stable.
- `LabResultTableVariant`: `default` | `plain` | `striped` | `grid`.
