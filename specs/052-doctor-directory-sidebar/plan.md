# Implementation Plan: Doctor Directory (sidebar)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- Base `doctor-directory`: move its search, filter and paging state into an exported
  `useDoctorDirectory` hook (plus `doctorDirectoryAny`, `DoctorDirectoryFilterValues`,
  `DoctorDirectorySelectFilter`); no behaviour change, base tests unchanged and passing.
- New item `doctor-directory-sidebar` (button, checkbox, input, label, select, doctor-directory,
  doctor-card-row, medkit-utils): `section` root with `@container/directory`; heading, then a
  grid from `@3xl`: `form role="search"` column (search, Selects, checkbox, Clear filters) and a
  results column (status count, `ul` of `DoctorCardRow`, Show more). Stacks below `@3xl`.
- Docs: `design: 'Grid'` on the base, `designOf` + `design: 'Sidebar'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 Export the base's filter state as `useDoctorDirectory`; base tests pass
- [x] T002 [US1] apps/www/registry/medkit/doctor-directory-sidebar/doctor-directory-sidebar.tsx
- [x] T003 [US1] tests next to it
- [x] T004 [US2] variants + dense, shared variant tests
- [x] T005 demo, shim, integration snippets (registry.json, docs entry), changeset
- [x] T006 checks
