# Research: Order List

## Priority words shared with tasks

- **Decision**: `OrderPriority = TaskPriority`, `orderPriorityLabel = taskPriorityLabel`.
- **Rationale**: Routine / Urgent / STAT are the same words on orders and on the tasks they
  generate; one table keeps them in step after `shadcn add`.

## Kind grouping as the default

- **Decision**: group by kind by default with a fixed kind order, STAT first in a group.
- **Rationale**: the roadmap asks for "grouped by kind"; order review screens are read by
  category (meds, labs, imaging). Status grouping is offered for reconciliation screens.
