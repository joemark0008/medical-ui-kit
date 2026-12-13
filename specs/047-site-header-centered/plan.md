# Implementation Plan: Site Header (centred)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `site-header-centered` (button, navigation-menu, sheet, medkit-utils, medkit-theme):
  `header` root; row 1 is a three-column grid (`1fr auto 1fr`): phone on the start side, brand
  centred, emergency/actions/call to action/menu button on the end side; row 2 (from `md`) is the
  centred `NavigationMenu` (`viewport={false}`, one level of dropdowns) above a rule. The drawer
  is the base's `Sheet` unchanged.
- Self-contained: `@/components/site-*` is restricted by the ESLint registry fence (the docs
  site owns `src/components/site-header.tsx`), so the prop types are re-declared, same shape.
- Docs: `design: 'Bar'` on the base, `designOf` + `design: 'Centered'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, same props).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/site-header-centered/site-header-centered.tsx
- [x] T002 [US1] [US2] tests next to it (13)
- [x] T003 [US3] variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 checks (vitest, eslint, tsc, prettier)
