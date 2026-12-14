# Implementation Plan: Patient Search (dialog)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `patient-search-dialog` (button, command, kbd, patient-search, medkit-utils): the root
  is a `Button` trigger (search icon, label or selected name + MRN, `Kbd` hint); a document
  keydown listener toggles on Ctrl/⌘ + letter; `CommandDialog` holds `PatientSearch
variant="plain"` with every contract prop passed through. Picking closes; a small child
  effect refocuses the trigger after the content unmounts (no `DialogTrigger` inside
  `CommandDialog`).
- Adds the shadcn `kbd` primitive and `src/components/patient-search.ts`.
- Docs: `design: 'Inline box'` on the base, `designOf` + `design: 'Dialog'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/patient-search-dialog/patient-search-dialog.tsx
- [x] T002 [US1] tests next to it (13)
- [x] T003 [US2] variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 checks (vitest, eslint, tsc, prettier)
