# Implementation Plan: Medication List

**Branch**: `008-medication-list` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

A `medication-list` registry item (category clinical): the current medications on a chart as a
card of rows grouped by status (active, as needed, held, discontinued), each row showing name,
dose, route, frequency, then indication, prescriber and start/stop dates, with "High alert" and
"Held" in words. The `Medication` record and its status vocabulary go into `medkit-utils` so the
later `medication-list-table` design reuses them. `variant` (`default`, `plain`, `outline`) from
`medicationListVariants`, `dense`, `max`, `onSelect`, `loading`, empty state.

## Technical Context

**Language/Version**: TypeScript strict, React 19
**Primary Dependencies**: shadcn `badge`, `button`, `card`, `skeleton`;
`class-variance-authority`; `@medkit/medkit-utils` (`Medication`, `groupMedications`,
`formatDate`); `@medkit/medkit-theme` tokens
**Testing**: Vitest + React Testing Library
**Constraints**: theme tokens only; status in words; no line-through on drug names; fictional
data; one file

## Constitution Check

- **I. You own the code**: one file; vocabulary tables in `medkit-utils`; row rendering in an
  exported `MedicationItem`. ✔
- **II. Build on shadcn**: `Card` composition for the frame, `Badge` for flags, `Button` for
  "Show more", `Skeleton` for loading; cva for the looks; tokens only. ✔
- **III. Accessible**: root `role="region"` labelled by the title; each group a `ul` labelled
  by its heading; rows `li`; selectable rows are `button`s; tests via `getByRole`. ✔
- **IV. Clinical honesty**: shows the record verbatim; the high-alert flag is the record's. ✔
- **V. Simplicity**: grouping is a ten-line helper; no sorting beyond grouping; no filters. ✔

## Project Structure

```text
specs/008-medication-list/{spec,plan,research,data-model,quickstart,tasks}.md, contracts/, checklists/
apps/www/registry.json                              # + medication-list; medkit-utils description
apps/www/registry/medkit/lib/medkit.ts              # + Medication, MedicationStatus, medicationStatusLabel, medicationStatusOrder, groupMedications
apps/www/registry/medkit/lib/medkit.test.ts         # + tests
apps/www/registry/medkit/medication-list/
├── medication-list.tsx
└── medication-list.test.tsx
apps/www/src/demos/medication-list.tsx              # look switch, dense toggle, selectable list, empty, loading
apps/www/src/docs/registry.tsx                      # + manifest entry (category clinical)
packages/react/src/index.ts                         # + export
.changeset/medication-list.md
README.md                                           # + row, status count, next-up list
ROADMAP.md                                          # medication-list → live
```

## Design

- `medkit-utils`: see `data-model.md`. `groupMedications(medications, order =
medicationStatusOrder)` returns `{ status, medications }[]` for non-empty groups in `order`.
- `medication-list.tsx`:
  - `medicationListVariants = cva('gap-3', { variants: { variant: { default: '', plain:
'bg-transparent ring-0 shadow-none', outline: 'bg-transparent shadow-none' }, dense: {
true: '[--card-spacing:--spacing(3)]', false: '' } } })` applied on the shadcn `Card` root
    through `cn` (later classes win over the primitive's `bg-card`/`ring-1`).
  - Root: `<Card role="region" aria-labelledby={titleId} data-slot="medication-list"
data-variant data-dense aria-busy>`; `CardHeader` with `CardTitle id={titleId}`,
    `CardDescription` summary, `CardAction` actions; `CardContent` with the groups.
  - Group: `<section>` with a heading `<h4 id>` (eyebrow style) and `<ul aria-labelledby>`;
    with `groupBy: 'none'` a single `ul` labelled by the title.
  - `MedicationItem` (`li`): name + flags (High alert, status word), sig line (dose · route ·
    frequency), context line (for indication · prescriber · Started/Stopped), note. Dense:
    one line. `onSelect` wraps the body in a `button`.
  - `max`: cap the rows across groups in display order; "Show N more" button with
    `aria-expanded`.
- Demo: look `ToggleGroup`, dense `Toggle`, a nine-order fictional list with every status and
  two high-alert rows, selection readout, and a side-by-side of empty and loading states.

## Complexity Tracking

None.
