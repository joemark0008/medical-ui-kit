# Research: Task List

## Deriving "overdue" from the clock

- **Decision**: `taskBucketOf(task, now, dueWindowMinutes)` computes overdue/due/later for
  pending tasks; `now` is a prop with a default of the real clock.
- **Rationale**: the roadmap asks for the grouping; it is a presentation grouping of a due time,
  not a clinical judgement, and the prop keeps tests and snapshots stable. The appointment card
  deliberately does not infer "late" because its status is a scheduling record; a task's due
  time has no such record.

## Checkbox labelling

- **Decision**: `aria-label="Mark <title> done"` / "Mark <title> not done".
- **Rationale**: a bare checkbox next to a title is not labelled by it without `id`/`htmlFor`
  plumbing; the explicit label reads naturally and the test finds it by name.

## Cancelled tasks

- **Decision**: struck-through title, disabled checkbox, the word "Cancelled".
- **Rationale**: unlike a drug name, a struck task title reads as "not to be done", which is the
  message; the word carries it for screen readers.
