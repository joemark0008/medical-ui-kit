# Research: Lab Result Table

## Flags are the record's, not the table's

- **Decision**: the Flag column shows `labFlagLabel[result.flag]` and nothing when `flag` is
  missing. `flagLabResult(value, range)` lives in `medkit-utils`, is never called by the
  item, and returns only `low` / `high` / `normal` (or `undefined` for a string value or a
  range without numeric bounds).
- **Rationale**: constitution IV. A lab's flag already accounts for age, sex, method and
  critical limits the table cannot know; recomputing it would silently disagree with the
  report. The helper exists so a consumer with validated bounds can fill `flag` before
  rendering, and its name says that is a choice.
- **Alternatives**: a `flagFromRange` prop that turns on computation (rejected: one prop away
  from a silent clinical decision); critical bounds in `LabRange` (rejected for now: the
  roadmap brief fixes the shape as `{ low, high, text }`; critical limits come from the
  consumer's rules).

## Panel grouping as row groups

- **Decision**: one `tbody` per panel; the heading row is a `th scope="colgroup"` spanning
  all columns; the unnamed panel is last and headed "Other results".
- **Rationale**: a `tbody` per group is the HTML pattern for grouped rows and gives assistive
  technology a row group per panel; a `th` with `colgroup` scope is the documented way to head
  a group of rows that spans the table. Sorting inside each panel keeps the heading honest.
- **Alternatives**: a single `tbody` with a heading `tr` (rejected: no grouping semantics);
  a `Card` per panel each holding a table (rejected: four tables, four sets of headers, no
  shared sort).

## Reference text

- **Decision**: `formatLabRange` returns `text` verbatim when present, else "low–high", "≥ low"
  or "≤ high" (en dash, non-breaking space), with numbers formatted as given (up to three
  fraction digits), else `null`.
- **Rationale**: matches `vitals-card`'s `formatRange` so the two items read alike; labs
  routinely report ranges that are not two numbers ("< 200", "Negative", "See note"), hence
  `text` wins.

## Value formatting

- **Decision**: numbers through `Intl.NumberFormat('en', { maximumFractionDigits: 3 })`,
  strings verbatim; numeric cells `text-right tabular-nums`, string cells `text-left`; unit
  shown only after a number.
- **Rationale**: the consumer decides precision by the number they pass (13.2 stays 13.2);
  three digits covers lab precision without inventing trailing zeros. "4.0" is a string
  concern for the consumer ("4.0") when the trailing zero matters.

## Signed change

- **Decision**: `formatLabDelta(value, previous)` as in `vitals-card` ("+0.8", "−1.2",
  "±0"); shown beside the value with a hidden "Change" prefix; only when both are numbers.
- **Rationale**: same convention as the vitals card so a reviewer reads both the same way.

## Status words and cancelled rows

- **Decision**: `preliminary` / `corrected` / `cancelled` as an outline `Badge` beside the test
  name; `final` (or none) shows nothing. Cancelled rows are muted, keep their value verbatim,
  and show no flag word.
- **Rationale**: a non-final result needs a word, a final one is the norm; a cancelled result
  is still part of the record but a flag on it would read as a live finding.

## `now`

- **Decision**: not a prop. `timeZone` alone makes every timestamp stable; nothing in the
  table is relative to the current time.
- **Rationale**: an unused prop would be a lie in the contract; the reason the brief wants
  `now` (stable output in tests) is met by `timeZone`.

## Variants

- **Decision**: the same four looks and classes as `patient-table` (`default` framed,
  `plain`, `striped` even rows, `grid` shaded header with column rules) and the same `dense`
  classes.
- **Rationale**: the two tables sit on the same screens; identical looks make them read as one
  system. Constitution: a variant changes surfaces only.
