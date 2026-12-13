# Implementation Plan: Session Timeout (banner)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- Base `session-timeout-dialog`: extract the clock, announced steps and once-only expiry into an
  exported `useSessionCountdown` hook (and export `announced`); the dialog uses it, no behaviour
  change.
- New item `session-timeout-dialog-banner` (button, session-timeout-dialog, medkit-theme): sticky
  `section` with `@container/banner`, inner flex that becomes one row from `@xl`: icon, title and
  the polite status, then "Stay signed in" and "Sign out".
- Docs: `design: 'Dialog'` on the base, `designOf` + `design: 'Banner'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, same props).

## Tasks

- [x] T001 [US1] base hook extraction, dialog tests unchanged and passing
- [x] T002 [US1] apps/www/registry/medkit/session-timeout-dialog-banner/session-timeout-dialog-banner.tsx
- [x] T003 [US1] tests next to it
- [x] T004 [US2] variants + dense, shared variant tests
- [x] T005 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T006 checks
