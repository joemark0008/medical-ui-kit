# Implementation Plan: Task List (board)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `task-list-board` (badge, button, card, checkbox, skeleton, task-list, medkit-utils,
  medkit-theme): `Card` region with `@container/board`; an inner focusable column group that
  stacks, and from `@2xl` becomes a column grid that scrolls sideways; each column a `section`
  with an `h3` and count, a `ul` of task cards (checkbox, title button, kind · patient · bed,
  priority badge and due words, assignee, note, done by).
- Reuses `formatDue`, `summarizeTasksLine`, `taskPriorityTone` and `taskPriorityClass` (now
  exported, renamed from the private `priorityClass`) from `task-list`.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/task-list-board/task-list-board.tsx
- [x] T002 [US1, US2] tests next to it
- [x] T003 [US3] variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 checks (vitest, eslint, tsc)
