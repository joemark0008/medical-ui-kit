# Data model: Task List

## `Task` (medkit-utils)

| Field         | Type            | Notes                                                                 |
| ------------- | --------------- | --------------------------------------------------------------------- |
| `id`          | `string?`       | Key, toggle and selection identity.                                   |
| `title`       | `string`        | Required.                                                             |
| `kind`        | `TaskKind?`     | medication, vitals, assessment, procedure, lab, communication, other. |
| `patient`     | `Patient?`      | Shared record; the name is shown.                                     |
| `bed`         | `string?`       | Shown after the patient name.                                         |
| `due`         | `DateInput?`    | Drives the bucket and the due words.                                  |
| `priority`    | `TaskPriority?` | routine (default), urgent, stat.                                      |
| `status`      | `TaskStatus?`   | pending (default), done, cancelled.                                   |
| `assignee`    | `string?`       |                                                                       |
| `note`        | `string?`       |                                                                       |
| `completedAt` | `DateInput?`    | Shown on done rows.                                                   |
| `completedBy` | `string?`       | Shown on done rows.                                                   |

## Buckets

`overdue` Overdue · `due` Due now · `later` Later · `done` Done · `cancelled` Cancelled, in
that order (`taskBucketOrder`). `taskBucketOf(task, now, window)`; `groupTasks(tasks, now,
window)` sorts the pending buckets by due time.
