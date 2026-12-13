# Implementation Plan: Queue Board (list)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `queue-board-list` (table, queue-board, medkit-utils): `section` root with the title
  and the waiting count; a now-serving `section` (`aria-live="polite"`, `aria-atomic`) holding the
  station table (Station, Ticket, Status, Lane); a waiting table (#, Ticket, Lane); a finished
  table (Ticket, Status, Station) when `showDone`.
- Reuses `queueBoardLabel` and the `QueueBoardProps` type from `queue-board`; no base change.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/queue-board-list/queue-board-list.tsx
- [x] T002 [US1, US2] tests next to it
- [x] T003 [US3] variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 checks (vitest, eslint, tsc)
