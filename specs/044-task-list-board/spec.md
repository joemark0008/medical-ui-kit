# Feature Specification: Task List (board)

**Feature**: `044-task-list-board` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - See the shift's work as a board (P1)

A charge nurse on a ward station screen sees the tasks as columns side by side: Overdue, Due now,
Later, then Done and Cancelled when they hold tasks. Each task is a small card with the title,
kind, patient and bed, the priority and due time in words, the assignee and note.

**Acceptance**: with a fixed clock, an urgent task due an hour ago sits in the Overdue column and
reads "Urgent" and "Overdue · due 11:15"; each column heading shows its count; an empty pending
column says "Nothing overdue" (etc.).

### User Story 2 - Act on a task (P1)

The checkbox reports done/not done, cancelled tasks are disabled, and the title opens the task,
from the mouse or the keyboard.

### User Story 3 - Fit the board to its place (P2)

Framed, plain or outline look, and dense, without the content changing. On a narrow container the
columns stack; on a wide one they sit side by side and scroll sideways.

### Edge Cases

- No tasks: "No tasks". Loading: placeholder columns and `aria-busy`.
- `max` caps the cards per column behind "Show N more". `groupBy="none"`: one "All tasks" column.

## Requirements

- **FR-001** Same props as `task-list` (`Task[]`, `now`, `timeZone`, `dueWindowMinutes`,
  `groupBy`, `max`, `onToggle`, `onSelect`, `title`, `actions`, `loading`, `loadingRows`).
- **FR-002** Grouping, words and tones come from `task-list` and `medkit-utils`; status never by
  colour alone.
- **FR-003** `variant` (default/plain/outline) from exported `taskListBoardVariants`, `dense`,
  `data-variant` on the root.
- **FR-004** Docs: lives on the Task List page (`designOf: 'task-list'`, design "Board").

## Success Criteria

- **SC-001** At 1100 px the five columns sit side by side; at 384 px they stack.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base list keeps its look; it is labelled design "List".
