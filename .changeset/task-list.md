---
'@joemark0008/medkit': minor
---

New `TaskList`: nursing and ward tasks grouped by when they are due (overdue, due now, later,
done, cancelled) against a `now` you control, each row with title, kind, patient and bed, due
time, priority as a word (Urgent, STAT in the abnormal and critical tones), assignee and note,
and a checkbox (`onToggle`) to mark it done. `variant` (`default`, `plain`, `outline`) via
`taskListVariants`, `dense`, `max`, `onSelect`, `dueWindowMinutes`, `timeZone`, `loading` and
an empty state; `TaskItem`, `formatDue` and `summarizeTasksLine` exported. `medkit-utils` gains
the `Task` record, `TaskPriority`, `TaskStatus`, `TaskKind`, `TaskBucket`, their word tables,
`taskBucketOf` and `groupTasks`.
