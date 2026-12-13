# Implementation Plan: Problem List (table)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `problem-list-table` (skeleton, table, problem-list, medkit-utils, medkit-theme): root
  `div` with `@container/problem-table`, shadcn `Table`, one `TableBody` per status group with a
  `th scope="colgroup"` heading row; rows from `sortProblems`; `problemCode` and
  `formatProblemOnset` reused from the base; Code and Recorded cells `hidden @xl:table-cell` with
  a folded line under the name below that width.
- Reuses `@/components/problem-list` (new 3-line re-export in `apps/www/src/components`).
- Docs: `design: 'List'` on the base, `designOf` + `design: 'Table'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/problem-list-table/problem-list-table.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] variants + dense + narrow fold, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 checks
