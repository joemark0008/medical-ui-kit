# Implementation Plan: Account Setup Form (split)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `account-setup-form-split` (depends on `@medkit/account-setup-form`, `@medkit/login-form-split`, medkit-utils):
  root grid from `loginFormSplitLooks`, `LoginFormSplitPanel` + `LoginFormSplitMain` around
  `<AccountSetupForm {...form} variant="plain" />`.
- `login-form-split` exports its panel, main column and class maps (no behaviour change).
- Docs: `design: 'Card'` on the base, `designOf` + `design: 'Split'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, same props).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/account-setup-form-split/account-setup-form-split.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] variants + dense + panel side, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs entry), changeset
- [x] T005 checks (vitest, eslint, tsc)
