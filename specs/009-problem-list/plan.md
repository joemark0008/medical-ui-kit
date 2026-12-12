# Implementation Plan: Problem List

**Branch**: `009-problem-list` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

A `problem-list` registry item (category clinical): a patient's conditions and diagnoses as a
card of rows grouped by status (active, chronic, inactive, resolved) with a count per group,
each row showing the name, the code verbatim with its system ("ICD-10 E11.9", muted mono), the
onset (date or free text), the severity word ("Severe" in the abnormal tone), then recorded-by
and note. Explicit "No active problems" (`status="none"`, with recorded line) and "Problems not
assessed" (`status="unknown"`) states. The `Problem` record, its vocabularies, `problemOnsetDate`
and `sortProblems` go into `medkit-utils` so a later design reuses them. `variant` (`default`,
`plain`, `striped`) from `problemListVariants`, `dense` (one line, no frame), `groupBy`, `max`,
`onSelect`, `loading`, `now`.

## Technical Context

**Language/Version**: TypeScript strict, React 19
**Primary Dependencies**: shadcn `badge`, `button`, `card`, `skeleton`;
`class-variance-authority`; `@medkit/medkit-utils` (`Problem`, `sortProblems`,
`problemOnsetDate`, `formatDate`); `@medkit/medkit-theme` tokens
**Testing**: Vitest + React Testing Library, fixed `now`
**Constraints**: theme tokens only; status and severity in words; codes verbatim; no
line-through; fictional data; one file

## Constitution Check

- **I. You own the code**: one file; vocabulary tables and the sort in `medkit-utils`; row
  rendering in an exported `ProblemItem`; `problemListVariants` exported. ✔
- **II. Build on shadcn**: `Card` composition for the frame, `Badge` for the severe word,
  `Button` for "Show more", `Skeleton` for loading; cva for the looks; tokens only
  (`text-medkit-abnormal`, `bg-muted/40` for stripes, `font-mono` for codes). ✔
- **III. Accessible**: root `role="region"` labelled by the title; each group a `ul` labelled
  by its status word; rows `li`; selectable rows are `button`s; tests via `getByRole`. ✔
- **IV. Clinical honesty**: codes and severity are the record's, shown verbatim; "not
  assessed" is distinct from "no active problems"; no clinical claim in copy. ✔
- **V. Simplicity**: grouping reuses the medication-list pattern inline; the sort is a
  comparator on `problemOnsetDate`; no filters, no editing. ✔

Post-design re-check: unchanged, no deviations.

## Project Structure

```text
specs/009-problem-list/{spec,plan,research,data-model,quickstart,tasks}.md, contracts/, checklists/
apps/www/registry.json                              # + problem-list; medkit-utils description
apps/www/registry/medkit/lib/medkit.ts              # + Problem, ProblemStatus, ProblemSeverity, problemStatusLabel, problemStatusOrder, problemSeverityLabel, problemOnsetDate, sortProblems
apps/www/registry/medkit/lib/medkit.test.ts         # + tests
apps/www/registry/medkit/problem-list/
├── problem-list.tsx
└── problem-list.test.tsx
apps/www/src/demos/problem-list.tsx                 # look switch, dense toggle, grouping switch, selectable list with max, none/unknown/loading
apps/www/src/docs/registry.tsx                      # + manifest entry (category clinical)
packages/react/src/index.ts                         # + export
.changeset/problem-list.md
README.md                                           # + row, status count
ROADMAP.md                                          # problem-list → live
```

## Design

- `medkit-utils`: see `data-model.md`. `problemOnsetDate(problem)` returns a `Date` for a
  `Date` onset or an ISO calendar-date string, else `null`. `sortProblems(problems, order =
problemStatusOrder)` returns a new array in status order, then dated newest first, then
  undated in input order.
- `problem-list.tsx`:
  - `problemListVariants = cva('gap-3', { variants: { variant: { default: '', plain:
'bg-transparent shadow-none ring-0', striped: '' }, dense: { true: 'gap-1 rounded-none
bg-transparent py-0 shadow-none ring-0 [--card-spacing:--spacing(2)]', false: '' } } })`
    applied on the shadcn `Card` root through `cn`. Stripes are a row class keyed by the
    variant (`even:bg-muted/40` on the `li`), so they survive `dense`.
  - Root: `<Card role="region" aria-labelledby={titleId} data-slot="problem-list"
data-variant data-dense data-status aria-busy>`; `CardHeader` with `CardTitle id={titleId}`
    (eyebrow size when dense), `CardDescription` summary, `CardAction` actions; `CardContent`
    with the statement, the groups and the "Show more" control.
  - Group: `<section data-slot="problem-group">` with `<h4>` holding a `<span id>` with the
    status word and a muted count, and `<ul aria-labelledby={wordId}>`; with `groupBy="none"` a
    single `ul` labelled by the title.
  - `ProblemItem` (`li`): name, code (`font-mono text-muted-foreground`), severity word
    (`Badge variant="outline"` in the abnormal tone for severe, muted span otherwise), onset
    line, context line ("Recorded by"), note. Dense: one line. `onSelect` wraps the body in a
    `button`.
  - Statements: `status="none"` → `CircleCheck` icon + "No active problems" + "Recorded <date>
    by <name>"; `status="unknown"` → `CircleAlert` icon + "Problems not assessed" in the
    abnormal tone + "No record of review."
  - `max`: cap the rows across groups in display order; "Show N more" button with
    `aria-expanded`.
- Demo: look `ToggleGroup`, dense `Toggle`, grouping `ToggleGroup`, an eight-problem fictional
  list with every status and severity, codes on some rows, `max={5}`, selection readout, and a
  grid of the none, unknown and loading states.

## Complexity Tracking

None.
