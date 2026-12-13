# Implementation Plan: Doctor Card (row)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `doctor-card-row` (avatar, button, skeleton, doctor-card, medkit-utils, medkit-theme):
  `article` root with `@container/doctor-row`; inner flex row that wraps below `@2xl`: avatar,
  identity column (heading, title, availability list), a `dl` of facts plus the bio, actions.
  Words, `doctorInitials` and the props type come from `@/components/doctor-card`.
- Shim `apps/www/src/components/doctor-card-row.ts` so `doctor-directory-sidebar` can import it.
- Docs: `design: 'Card'` on the base, `designOf` + `design: 'Row'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/doctor-card-row/doctor-card-row.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] variants + dense, shared variant tests
- [x] T004 demo, shim, integration snippets (registry.json, docs entry), changeset
- [x] T005 checks
