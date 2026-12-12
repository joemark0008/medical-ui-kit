# Implementation Plan: Task List

**Branch**: `018-task-list` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

A `task-list` registry item (category workflow) on the shadcn `Card`: tasks grouped by bucket
(overdue, due now, later, done, cancelled) computed from `due` and `now`, rows with a shadcn
`Checkbox`, priority words in the status tones, patient and bed, due time. The `Task` record,
buckets and grouping go into `medkit-utils`.

## Technical Context

TypeScript strict, React 19; shadcn `badge`, `button`, `card`, `checkbox`, `skeleton`;
`class-variance-authority`; `@medkit/medkit-utils`; Vitest + Testing Library.

## Constitution Check

- I: one file; tones at the top, words in `medkit-utils`. ✔
- II: `Card`, `Checkbox`, `Badge`, `Button`, `Skeleton`; cva looks; tokens only. ✔
- III: region named by the title, lists named by bucket headings, checkbox labelled "Mark
  <title> done", titles as buttons; tests through `getByRole`. ✔
- IV: due grouping is a documented presentation default; status is the record's. ✔
- V: no drag ordering, no filters, no inline editing. ✔

## Design

- `taskListVariants = cva('gap-3', { variant: { default, plain, outline }, dense })`.
- `TaskItem` (`li`): control (checkbox when `onToggle`, else a done/cancelled icon or a dot),
  title (button when `onSelect`), kind word, patient · bed, assignee, note, "Done <time> by
  <who>"; right column: priority badge, "Due HH:MM" or "Overdue · due HH:MM", "Cancelled".
- `formatDue(due, now, timeZone)`: time only on the same day, else "13 Dec 2026, 09:00".
- `TaskList`: `Card role="region"`, summary from `summarizeTasksLine`, one `section` + `h4` +
  `ul` per bucket from `groupTasks`; `max` caps rows across groups.

## Complexity Tracking

None.
