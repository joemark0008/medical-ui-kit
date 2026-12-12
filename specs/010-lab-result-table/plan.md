# Implementation Plan: Lab Result Table

**Branch**: `010-lab-result-table` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

A `lab-result-table` registry item (category clinical): laboratory results in a shadcn `Table`,
one row group per panel with a heading row (panel name, "Collected <time>", specimen, lab),
then one row per test with the test name (code verbatim, status word when not final, note),
the value with unit (numeric right aligned in tabular numerals, signed change from the previous
value; strings verbatim), the reference text, the flag word from the record (abnormal tone for
low/high/abnormal, critical tone with an icon and a hidden "Critical result" description for
critical-low/critical-high) and the collected time. The table never computes a flag. The
`LabResult` record, its vocabularies, `formatLabRange`, `flagLabResult`, `formatLabValue`,
`formatLabDelta` and `groupLabResults` go into `medkit-utils` for the later cards design.
`variant` (`default`, `plain`, `striped`, `grid`) from `labResultTableVariants`, `dense`,
`groupBy`, `sortable`/`defaultSort`/`onSortChange`, `onSelect`/`selectedId`, `caption`,
`loading`/`loadingRows`, `emptyMessage`, `timeZone`.

## Technical Context

**Language/Version**: TypeScript strict, React 19
**Primary Dependencies**: shadcn `badge`, `button`, `skeleton`, `table`;
`class-variance-authority`; `lucide-react` (`ArrowUp`/`ArrowDown`/`ArrowUpDown`,
`TriangleAlert`); `@medkit/medkit-utils` (`LabResult` and helpers, `formatDateTime`);
`@medkit/medkit-theme` tokens
**Testing**: Vitest + React Testing Library, `timeZone="UTC"` in tests
**Constraints**: theme tokens only; flags and statuses in words; the item never flags a value
itself; codes verbatim; no line-through; fictional data; one file

## Constitution Check

- **I. You own the code**: one file; vocabularies, range text and the optional flag helper in
  `medkit-utils`; `labResultTableVariants` exported; no hidden runtime. ✔
- **II. Build on shadcn**: `Table*` for the grid, `Button` for sort headers, `Badge` for the
  status word, `Skeleton` for loading; cva for the looks; tokens only (`text-medkit-abnormal`,
  `text-medkit-critical`, `bg-medkit-critical-soft`, `bg-muted/40`). ✔
- **III. Accessible**: a real `table` with `thead`/`tbody` per panel; heading rows are
  `th scope="colgroup"`; sort headers carry `aria-sort`; selectable rows have `tabIndex`,
  `aria-selected`, Enter/Space; critical rows carry `aria-describedby` to "Critical result";
  tests via `getByRole`/`getByText`. ✔
- **IV. Clinical honesty**: the flag shown is the record's; `flagLabResult` is opt-in, uses
  only the consumer's bounds and is documented as such; no clinical claim in copy. ✔
- **V. Simplicity**: sorting and grouping are two pure helpers; one row component; no
  filtering, no editing, no virtualisation. ✔

Post-design re-check: unchanged, no deviations.

## Project Structure

```text
specs/010-lab-result-table/{spec,plan,research,data-model,quickstart,tasks}.md, contracts/, checklists/
apps/www/registry.json                              # + lab-result-table; medkit-utils description
apps/www/registry/medkit/lib/medkit.ts              # + LabFlag, LabFlagStatus, labFlagLabel, labFlagStatus, LabResultStatus, labResultStatusLabel, LabRange, LabResult, LabPanel, formatLabRange, flagLabResult, formatLabValue, formatLabDelta, groupLabResults
apps/www/registry/medkit/lib/medkit.test.ts         # + tests
apps/www/registry/medkit/lab-result-table/
├── lab-result-table.tsx
└── lab-result-table.test.tsx
apps/www/src/demos/lab-result-table.tsx             # look switch, dense toggle, grouping switch, selection readout, loading and empty
apps/www/src/docs/registry.tsx                      # + manifest entry (category clinical)
packages/react/src/index.ts                         # + export
.changeset/lab-result-table.md
README.md                                           # + row, status count, "Next up" list
ROADMAP.md                                          # lab-result-table → live
```

## Design

- `medkit-utils`: see `data-model.md`. `groupLabResults(results)` returns `LabPanel[]` in
  order of first appearance, the unnamed panel (`name: null`) last, each carrying the first
  `collectedAt`, `specimen` and `lab` found among its results. `formatLabValue(value)` formats
  a number with up to three fraction digits (`Intl.NumberFormat('en')`) and returns a string
  verbatim. `formatLabDelta(value, previous)` returns "+0.8" / "−1.2" / "±0" for two numbers,
  else `null`.
- `lab-result-table.tsx`:
  - `labResultTableVariants` = the `patient-table` map (same four keys and `dense` key) so the
    two tables look alike side by side; `rowVariant` per look for stripes.
  - Root `<div data-slot="lab-result-table" data-variant data-dense aria-busy>` wrapping
    `<Table>`; `caption`; one `TableHeader` with Test (sort `test`), Value (sort `value`,
    right aligned), Reference, Flag, Collected (sort `collectedAt`); header buttons as in
    `patient-table`.
  - Body: one `TableBody` per panel (a row group each). With `groupBy="panel"` the first row
    of each body is `<TableRow data-slot="lab-panel-row"><TableHead scope="colgroup"
colSpan={5}>` with the panel name in `font-semibold` and the muted facts joined by "·";
    the unnamed panel is headed "Other results". With `groupBy="none"` a single body with no
    heading row. Loading and empty states are one body each.
  - `LabResultRow` (internal, uses `useId` for the critical description): cells per
    `contracts/lab-result-table.md`. `data-flag`, `data-status`; critical rows
    `bg-medkit-critical-soft` + bold name + `aria-describedby`; cancelled rows
    `text-muted-foreground` and no flag word. Selection and keyboard as `patient-table`.
  - Sorting: `sortLabResults(results, sort)` exported; applied per panel.
- Demo: look `ToggleGroup`, dense `Toggle`, grouping `ToggleGroup`, selection readout; two
  fictional panels (CBC and BMP, eleven results) covering every flag, a string value, a
  preliminary, a corrected and a cancelled result, previous values and notes; a loading table
  and an empty table beneath.

## Complexity Tracking

None.
