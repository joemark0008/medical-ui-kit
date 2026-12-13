# Implementation Plan: Care Team Card (list)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `care-team-card-list` (avatar, button, skeleton, care-team-card, medkit-utils,
  medkit-theme): `section` root with an `h3` heading, summary from `summarizeCareTeamLine`,
  actions; `ul` of rows (avatar, name or link-button, role line, status words, page and call
  icon buttons); "Show N more" with `aria-expanded`.
- Docs: `design: 'Card'` on the base, `designOf` + `design: 'List'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/care-team-card-list/care-team-card-list.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] variants + dense, cap, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 lint, typecheck, tests
