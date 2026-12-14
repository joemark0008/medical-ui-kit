# Implementation Plan: User List

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-14

- `medkit-utils`: `SystemUser`, `SystemUserStatus`, `systemUserStatusLabel`,
  `systemUserStatusTone`, `systemUserStatuses`, `SystemUserFilter`, `filterSystemUsers`, with
  tests. Roles reuse `PermissionRole` (spec 084).
- `user-list` (avatar, badge, button, dropdown-menu, input, label, select, skeleton, table,
  medkit-utils): toolbar, sortable headers, per-row `DropdownMenu`; exports the shared parts
  (`UserListToolbar`, `UserListHeader`, `UserListActionsMenu`, `SystemUserStatusBadge`,
  `SystemUserAvatar`, `SystemUserRoles`, `SystemUserMfa`, `SystemUserLastSignIn`,
  `useUserListFilter`, `sortSystemUsers`, `systemUserRoleNames`, `userListLabel`).
- `user-list-cards` (card, skeleton, user-list, medkit-utils): grid of cards; the name is a
  stretched button for selection so the menu button is not nested in another control.
- Adds `src/components/user-list.ts` (alias to the registry source).

**Constitution check**: I–V pass; no new dependency; designs rule pass (own items, own
variant/dense, shared records).

## Tasks

- [x] T001 records + helpers in lib/medkit.ts, tests
- [x] T002 [US1][US2] user-list + tests
- [x] T003 [US3] user-list-cards + tests
- [x] T004 [US4] variants + dense, shared variant tests
- [x] T005 demos, registry.json, docs manifest, npm export, changesets, README rows, templates sync
- [x] T006 checks (vitest, eslint, typecheck, prettier, registry and package builds)
