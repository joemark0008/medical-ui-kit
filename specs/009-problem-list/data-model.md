# Data model: Problem List

## `Problem` (medkit-utils)

| Field        | Type                                 | Notes                                                            |
| ------------ | ------------------------------------ | ---------------------------------------------------------------- |
| `id`         | `string?`                            | Key and selection identity.                                      |
| `name`       | `string`                             | Required. Shown verbatim.                                        |
| `code`       | `{ system: string; value: string }?` | Shown as "<system> <value>", never interpreted.                  |
| `onset`      | `DateInput \| string?`               | Date or ISO date string: formatted; any other string: free text. |
| `status`     | `ProblemStatus?`                     | Defaults to `active`.                                            |
| `severity`   | `ProblemSeverity?`                   | Shown as a word; `severe` in the abnormal tone.                  |
| `recordedBy` | `string?`                            | "Recorded by <name>".                                            |
| `note`       | `string?`                            | Free text.                                                       |

## `ProblemStatus`, `problemStatusLabel`, `problemStatusOrder`

| Status     | Word     | Tone    | Current? |
| ---------- | -------- | ------- | -------- |
| `active`   | Active   | neutral | yes      |
| `chronic`  | Chronic  | neutral | yes      |
| `inactive` | Inactive | muted   | no       |
| `resolved` | Resolved | muted   | no       |

`problemStatusOrder = ['active', 'chronic', 'inactive', 'resolved']` is the group order.

## `ProblemSeverity`, `problemSeverityLabel`

| Severity   | Word     | Tone     |
| ---------- | -------- | -------- |
| `mild`     | Mild     | muted    |
| `moderate` | Moderate | muted    |
| `severe`   | Severe   | abnormal |

## `ProblemListStatus` (item)

`known` (entries listed) | `none` (assessed, no active problems) | `unknown` (not assessed).
Defaults to `known` with entries, else `unknown`.

## `problemOnsetDate(problem): Date | null` (medkit-utils)

A `Date` for a `Date` onset or a string matching `^\d{4}-\d{2}-\d{2}`; `null` otherwise.

## `sortProblems(problems, order?)` (medkit-utils)

Returns a new array: status order first (missing status = active), then dated onsets newest
first, then undated in input order. Stable.
