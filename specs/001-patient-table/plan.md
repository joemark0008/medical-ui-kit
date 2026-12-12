# Implementation Plan: Patient Table

**Branch**: `001-patient-table` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

A `patient-table` registry item: a shadcn `Table` listing patients with identity, age,
allergies, last visit and status, client-side sorting on four columns, keyboard-accessible row
selection and an optional actions column. Loading and empty states included.

## Technical Context

**Language/Version**: TypeScript strict, React 19
**Primary Dependencies**: shadcn `table`, `avatar`, `badge`, `button`, `skeleton`;
`@medkit/medkit-utils` (`formatAge`, `formatDate`, `initials`, `toDate`); `lucide-react` icons
**Storage**: N/A
**Testing**: Vitest + React Testing Library, colocated
**Target Platform**: browsers, installed into consumer projects via the shadcn CLI
**Project Type**: component library (registry item + docs page)
**Constraints**: no imports from `apps/www/src`; theme tokens only; fictional demo data

## Constitution Check

- **I. You own the code**: single file, explicit props, no runtime beyond React and the
  primitives. ✔
- **II. Build on shadcn**: composes `Table*`, `Avatar`, `Badge`, `Button`, `Skeleton`. Status is
  a badge with text; allergy badges use `destructive`. No palette classes. ✔
- **III. Accessible**: `aria-sort` on sortable headers (buttons), rows with `onSelect` are
  focusable with Enter/Space, `aria-selected`, `aria-busy` while loading, caption support. Tests
  use role queries. ✔
- **IV. Clinical honesty**: presentation only; demo data fictional. ✔
- **V. Simplicity**: sorting is a `useState` + comparator, no table library (would be a single
  implementation of an abstraction). ✔

## Project Structure

```text
specs/001-patient-table/
├── spec.md
├── plan.md
└── tasks.md

apps/www/
├── registry.json                                   # + patient-table item
├── registry/medkit/patient-table/
│   ├── patient-table.tsx
│   └── patient-table.test.tsx
├── src/components/ui/{table,skeleton}.tsx          # added via shadcn CLI
├── src/demos/patient-table.tsx
└── src/docs/registry.tsx                           # + manifest entry
```

**Structure Decision**: one registry item folder, docs demo and manifest entry, per the
constitution's Registry rules.

## Design

- Props: `patients`, `loading`, `loadingRows=5`, `emptyMessage`, `caption`, `selectedId`,
  `onSelect`, `renderActions`, `sortable=true`, `defaultSort`, `onSortChange`, `now`, plus
  `ComponentProps<'div'>` forwarded to the wrapper.
- Sorting: `useState<PatientTableSort | undefined>(defaultSort)`; comparator by key; rows
  without `lastVisit` sort last regardless of direction.
- Row interaction only when `onSelect` is given: `tabIndex=0`, `onClick`, `onKeyDown`
  (Enter/Space), `data-state="selected"` for the selected row (styled by shadcn's `TableRow`).
- Actions cell stops click propagation so buttons do not select the row.

## Complexity Tracking

None.
