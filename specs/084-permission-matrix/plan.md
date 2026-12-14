# Implementation Plan: Permission Matrix

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-14

- `medkit-utils`: `Permission`, `PermissionRole`, `PermissionGrants`, `PermissionGroup`,
  `groupPermissions`, `hasPermissionGrant`, `setPermissionGrant` with tests.
- `permission-matrix` (card, table, checkbox, badge, skeleton, medkit-utils): controlled or
  uncontrolled grants; group rows with indeterminate checkboxes; `PermissionSensitiveBadge`
  and `permissionMatrixLabel` exported for the board.
- `permission-matrix-board` (card, tabs, button, badge, skeleton, permission-matrix,
  medkit-utils): Tabs per role, Available/Granted columns, native drag and drop with a ref
  fallback for the dragged id, Grant/Revoke buttons, live region.
- Adds `src/components/permission-matrix.ts` (alias to the registry source).

**Constitution check**: I–V pass; no new dependency; designs rule pass (own items, own
variant/dense, shared records).

## Tasks

- [x] T001 records + helpers in lib/medkit.ts, tests
- [x] T002 [US1] permission-matrix + tests
- [x] T003 [US2] permission-matrix-board + tests
- [x] T004 [US3] variants + dense, shared variant tests
- [x] T005 demos, registry.json, docs manifest, npm export, changesets, README rows, templates sync
- [x] T006 checks (vitest, eslint, typecheck, prettier, registry and package builds)
