# Implementation Plan: Message Thread (compact)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `message-thread-compact` (avatar, button, textarea, message-thread, medkit-utils,
  medkit-theme): `section` root, `h2` title, `role="log"` list with an `h3` band per day and
  ruled `article` rows (avatar, `header` with author, role, `time`, status word, then the body
  and attachment links); the viewer's rows carry a start rule and "You".
- Base: `message-thread` moves its composer into an exported `MessageThreadComposer` (same DOM
  and behaviour) so both designs share it.
- Docs: `design: 'Bubbles'` on the base, `designOf` + `design: 'Compact'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/message-thread-compact/message-thread-compact.tsx
- [x] T002 [US1] tests next to it (composer keyboard, busy, failure)
- [x] T003 [US2] variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs entry), changeset
- [x] T005 checks (vitest, eslint, tsc)
