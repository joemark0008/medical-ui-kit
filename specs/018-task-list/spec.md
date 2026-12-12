# Feature Specification: Task List

**Feature Branch**: `018-task-list` | **Created**: 2026-12-12 | **Status**: Implemented

**Input**: ROADMAP.md phase 3, row 2: "task-list (workflow): nursing and ward tasks: title,
patient, kind, due time, priority (routine/urgent/stat) in words, assignee; grouped
overdue/due/later/done; checkbox to complete; selectable. Shared type `Task`."

## User Scenarios & Testing

### User Story 1 - Work the shift's tasks in order (P1)

A nurse opens the worklist and sees what is overdue, what is due now and what comes later,
each with the patient and bed, and ticks tasks off as they are done.

**Acceptance Scenarios**:

1. **Given** tasks with due times, **When** the list renders at `now`, **Then** rows are grouped
   under "Overdue", "Due now" (within the window), "Later", "Done" and "Cancelled", in that
   order, and pending groups are sorted by due time.
2. **Given** a task, **When** its row renders, **Then** it shows the title, the kind word, the
   patient and bed, the due time, the assignee and the note.
3. **Given** urgent and STAT tasks, **When** rows render, **Then** the priority is a word in the
   abnormal and critical tones; routine tasks show no priority word.
4. **Given** an overdue task, **When** its row renders, **Then** it reads "Overdue · due HH:MM"
   in the abnormal tone.
5. **Given** `onToggle`, **When** the checkbox "Mark <title> done" is clicked, **Then** the
   handler receives the task and the new done state; a done task's box is checked and reads
   "Mark <title> not done"; a cancelled task's box is disabled.

### User Story 2 - Open a task (P2)

1. **Given** `onSelect`, **When** a title is clicked or activated with Enter, **Then** the
   handler receives the task.

### User Story 3 - Fit the list in cards, panels and worklists (P2)

1. **Given** each variant, **Then** groups, rows and words are identical and the root reports
   the look. 2. **Given** dense, **Then** one line per task without notes and assignee.
2. **Given** `max`, **Then** a "Show N more" control. 4. **Given** `loading` or no tasks,
   **Then** placeholder rows or "No tasks".

### Edge Cases

- A task without a due time is "Later". A due time on another day shows its date.
- The window ("Due now") is a presentation default (60 min) the consumer can change.
- Done and cancelled rows are never hidden; cancelled titles are struck through, done titles
  muted.

## Requirements

- **FR-001**: `medkit-utils` exports `Task`, `TaskPriority`, `TaskStatus`, `TaskKind`,
  `TaskBucket`, their label tables and orders, `taskBucketOf` and `groupTasks`, with tests.
- **FR-002**: Rows are grouped by bucket as labelled lists in `taskBucketOrder`; pending
  buckets sorted by due time; `groupBy="none"` keeps the input order.
- **FR-003**: Priority, due state and status are words; colour is never the only cue.
- **FR-004**: `onToggle` renders a labelled checkbox per row; `onSelect` makes titles buttons.
- **FR-005**: Header with title (default "Tasks"), pending counts and `actions`.
- **FR-006**: `variant` (`default`, `plain`, `outline`) from `taskListVariants`, `dense`;
  `data-variant`, `data-dense` on the root; variants change the frame only.
- **FR-007**: `max`, `loading`, empty state, `now`, `timeZone`, `dueWindowMinutes`.
- **FR-008**: Root is a region named by the title; rows `li[data-slot=task-item]` with
  `data-bucket` and `data-priority`.
- **FR-009**: Fictional data; tests, registry entry, docs page, npm export, changeset, README
  row and roadmap status.

## Success Criteria

- **SC-001**: In a monochrome rendering, overdue, due-now, urgent and STAT tasks are
  identifiable from words alone.
- **SC-002**: A screen-reader user can tick a task off by its name.

## Assumptions

- Overdue and due-now are presentation groupings from the clock, documented as such; done and
  cancelled are the record's.
