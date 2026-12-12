# Implementation Plan: Medication List (table design)

**Branch**: `015-medication-list-table` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

A `medication-list-table` registry item (category clinical): the table design of
`medication-list` for MAR-style screens, reconciliation and pharmacy review. The same
`Medication[]` from `medkit-utils` as a shadcn `Table` with the columns Medication, Dose,
Route, Frequency, Indication, Prescriber, Started, Stopped, Status; one `tbody` per status
with a heading row ("Active (2)") like `lab-result-table`'s panel rows; sorting, selection, an
actions column, four looks and dense like `patient-table`; a `columns` prop to hide columns;
an explicit `status` (`known` | `none` | `unknown`) for the empty list. Docs: `designOf:
'medication-list'`, `design: 'Table'`, and `design: 'List'` on the base.

## Technical Context

**Language/Version**: TypeScript strict, React 19
**Primary Dependencies**: shadcn `table`, `badge`, `button`, `skeleton` (all present in
`apps/www/src/components/ui/`); `class-variance-authority`; `@medkit/medkit-utils`
(`Medication`, `MedicationStatus`, `medicationStatusLabel`, `medicationStatusOrder`,
`groupMedications`, `formatDate`, `toDate`); `@medkit/medkit-theme` tokens
**Testing**: Vitest + React Testing Library, accessible queries
**Constraints**: theme tokens only; status in words; no line-through; the `Medication` record
does not change; fictional data; one file; demos may not import each other (data copied)

## Constitution Check

- **I. You own the code**: one file; column ids, column words, sort keys and the empty-state
  messages are exported tables at the top; `sortMedications` exported. ✔
- **II. Build on shadcn**: `Table*` primitives, `Badge` for "High alert", `Button` for sort
  headers, `Skeleton` for loading; cva for the looks; tokens only. ✔
- **III. Accessible**: real `table` with `th` headers, `aria-sort` on sortable headers,
  heading rows as `th scope="colgroup"`, rows with `tabIndex`/`aria-selected` when
  selectable, dashes with `aria-label`, the unknown state's icon hidden and its words
  visible; tests via `getByRole`. ✔
- **IV. Clinical honesty**: shows the record verbatim; status and high-alert are the
  record's; "not reconciled" is only what the consumer says with `status="unknown"`. ✔
- **V. Simplicity**: one sort model (inside groups), no filters, no pagination, no column
  reordering; `columns` is a hide list in a fixed order. ✔
- **Designs rule**: separate `<component>-<design>` item on the shared record; `designOf` in
  the docs manifest; own `variant`/`dense`, tests, demo, entry, export, changeset. ✔

## Project Structure

```text
specs/015-medication-list-table/{spec,plan,research,data-model,quickstart,tasks}.md, contracts/, checklists/
apps/www/registry.json                                        # + medication-list-table
apps/www/registry/medkit/medication-list-table/
├── medication-list-table.tsx
└── medication-list-table.test.tsx
apps/www/src/demos/medication-list-table.tsx                  # look switch, dense, grouping, selection, actions, states
apps/www/src/docs/registry.tsx                                # + entry (designOf/design); design: 'List' on medication-list
packages/react/src/index.ts                                   # + export
.changeset/medication-list-table.md
README.md                                                     # + row after medication-list, count, next-up line
ROADMAP.md                                                    # row 9 → live
```

## Design

- `medication-list-table.tsx` (see `contracts/medication-list-table.md`):
  - `medicationListTableVariants = cva('relative w-full', { variant: { default, plain,
striped, grid }, dense })` with the same class sets as `lab-result-table`; `rowVariant`
    map for the striped tint.
  - `medicationTableColumns` (nine ids in display order), `medicationTableColumnLabel` (the
    header words), `medicationListTableStatusMessage` (`none` → "No current medications",
    `unknown` → "Medications not reconciled"), `sortMedications`.
  - Root `<div data-slot="medication-list-table" data-variant data-dense aria-busy>` →
    `Table` with optional `TableCaption`, a `TableHeader` row of the visible columns (sort
    buttons on Medication, Started, Stopped, Status), and bodies:
    - loading: one `tbody` of `loadingRows` skeleton rows;
    - empty: one `tbody` with one full-width row: `emptyMessage`, or the `status` message
      (`unknown` adds a `CircleAlert` icon and the abnormal tone);
    - `groupBy="status"`: `groupMedications` → one `tbody` per group, first row
      `<th scope="colgroup" colSpan>` "Active" + " (2)"; `groupBy="none"`: one `tbody`.
  - `MedicationRow`: `tr[data-slot="medication-row"][data-status][data-high-alert]`, cells
    in column order, hidden columns skipped; Medication cell: name (muted when
    discontinued), "High alert" `Badge` with `TriangleAlert`, note under (not dense); dates
    via `formatDate`; Status cell: word, `PauseCircle` icon + abnormal tone for held, muted
    for discontinued; Actions cell stops click/keydown propagation.
  - Selection as in `patient-table`: `tabIndex=0`, `aria-selected`, `data-state="selected"`,
    Enter/Space when the row itself is the target.
  - `now` accepted (parity) and unused; the table computes nothing from today.
- Demo: the nine fictional orders from the base demo (copied), look `ToggleGroup`, dense
  `Toggle`, grouping `ToggleGroup`, selection readout, an "Open" action column, a caption;
  below: loading, `status="none"` and `status="unknown"` tables.
- Docs: new entry after `medication-list` with `designOf`/`design: 'Table'`; `design:
'List'` added to the base entry.

## Complexity Tracking

None.
