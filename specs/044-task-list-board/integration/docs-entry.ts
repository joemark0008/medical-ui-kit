  {
    name: 'task-list-board',
    exportName: 'TaskListBoard',
    title: 'Task List (board)',
    designOf: 'task-list',
    design: 'Board',
    type: 'component',
    category: 'workflow',
    description:
      'The task list as a board: overdue, due now and later (then done and cancelled when they hold tasks) as columns side by side, each task a small card with the title, kind, patient and bed, the priority and due time in words, the assignee and a done checkbox. Columns stack on a narrow container and scroll sideways on a wide one.',
    dependsOn: [
      'badge',
      'button',
      'card',
      'checkbox',
      'skeleton',
      'task-list',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: TaskListBoardDemo,
    demoSource: taskListBoardDemoSource,
    source: taskListBoardSource,
    usage: `import { TaskListBoard } from '@/components/task-list-board'

<TaskListBoard
  tasks={tasks}
  title="Ward 3 West · day shift"
  onToggle={(task, done) => markTask(task, done)}
  onSelect={(task) => openTask(task)}
/>

// a station screen: no frame, small cards, three per column
<TaskListBoard tasks={tasks} variant="plain" dense max={3} />`,
    props: [
      {
        name: 'tasks',
        type: 'Task[]',
        description:
          'The same records as Task List, from medkit-utils: title, kind, patient, bed, due, priority, status, assignee, note, completedAt, completedBy.',
        required: true,
      },
      {
        name: 'now',
        type: 'Date',
        description: 'The clock the columns and due words are computed against. Fix it in tests.',
      },
      { name: 'timeZone', type: 'string', description: 'Time zone for the due times.' },
      {
        name: 'dueWindowMinutes',
        type: 'number',
        description: 'How far ahead a task counts as "Due now". Default 60.',
      },
      {
        name: 'groupBy',
        type: "'bucket' | 'none'",
        description:
          'bucket (default): one column per group; overdue, due now and later always shown. none: one "All tasks" column in input order.',
      },
      {
        name: 'max',
        type: 'number',
        description: 'Show at most this many cards per column behind a "Show N more" control.',
      },
      {
        name: 'onToggle',
        type: '(task: Task, done: boolean) => void',
        description:
          'When given, each card has a checkbox labelled "Mark <title> done". Cancelled tasks are disabled.',
      },
      {
        name: 'onSelect',
        type: '(task: Task) => void',
        description: 'When given, each title is a button that reports its task.',
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Card title and the accessible name of the region. Default "Tasks".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the header.' },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Placeholder columns (loadingRows cards each, default 3) and aria-busy.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Framed card (default), no frame, or ring only. Classes are exported as taskListBoardVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Smaller cards: title, patient and the due words only.',
      },
      {
        name: '...props',
        type: 'ComponentProps<typeof Card>',
        description: 'Forwarded to the root card.',
      },
    ],
  },
