# Research: Medication List (table design)

## A design, not a variant or a layout prop

- **Decision**: a separate item `medication-list-table` on the shared `Medication` record,
  with its own `variant` map, tests, demo, registry entry, export and changeset.
- **Rationale**: constitution "Designs" and `ui-design` rule 11. The table has other
  structure (a `table` with columns, bodies and heading rows), other interactions (sorting,
  a hide-columns prop, an actions column) and other states than the card list; it shares
  almost no code with it.
- **Alternatives**: a `layout="table"` prop in `medication-list` (rejected: nothing to
  share beyond the record); a `variant` (rejected: variants may not change structure).

## Status groups as row groups with a count

- **Decision**: one `tbody` per status in `medicationStatusOrder` via `groupMedications`;
  the heading row is a `th scope="colgroup"` spanning the visible columns reading the
  status word and the count, "Active (2)".
- **Rationale**: the `lab-result-table` pattern; a `tbody` per group gives assistive
  technology a row group per status, and the count replaces the card list's summary line
  (the table has no header to put it in).
- **Alternatives**: a summary caption (rejected: a caption is one line and the per-group
  count sits where the reader looks).

## Sorting inside groups

- **Decision**: `sortable` (default true) on Medication (`name`), Started, Stopped and
  Status; sort applies inside each group; missing dates last in both directions; Status
  sorts by `medicationStatusOrder`; `defaultSort`/`onSortChange` as in `patient-table`.
- **Rationale**: same sort model as the other two tables; sorting across groups would break
  the grouping. Status sort exists for `groupBy="none"` where it is the only way to bring
  held orders together; inside groups it is a no-op and harmless.
- **Alternatives**: sorting on every column (rejected: dose/route/frequency are free text,
  a sort on them means nothing).

## Hiding columns

- **Decision**: `columns?: MedicationTableColumn[]` is a set of visible columns rendered in
  the fixed order of `medicationTableColumns`; Medication and Status are always shown; the
  default is all columns, minus Indication when `dense`.
- **Rationale**: nine columns do not fit a side panel; a hide list in a fixed order keeps
  the markup, the tests and the sort model simple. Medication and Status are the two facts
  a MAR cannot drop.
- **Alternatives**: column reordering (rejected, YAGNI); per-column `hide*` booleans
  (rejected: nine flat props).

## The explicit `status` prop

- **Decision**: `status?: 'known' | 'none' | 'unknown'`, default `known`. It only changes
  the empty row: `none` → "No current medications", `unknown` → "Medications not reconciled"
  in the abnormal tone with an icon. With rows present the rows render regardless.
- **Rationale**: the brief asks for it, and `problem-list`/`immunization-list` already use
  the vocabulary. The base `medication-list` has no such prop; the default `known` keeps
  the table's empty row equal to the other tables (`emptyMessage`) and leaves the base
  unchanged.
- **Alternatives**: deriving `unknown` from an empty list as `problem-list` does (rejected:
  a table on a MAR screen should not assert "not reconciled" on its own).

## Missing cells

- **Decision**: a muted dash with an `aria-label` naming what is missing ("No dose", "No
  start date"), as in `patient-table` and `lab-result-table`.
- **Rationale**: an empty cell in a MAR reads as "not entered"; a labelled dash keeps the
  grid aligned and gives screen readers a word.
