# Quickstart: Task List

```sh
npm test -w apps/www -- --run task-list medkit
npm run lint && npm run format:check && npm run typecheck
npm run registry:build && ls apps/www/public/r/task-list.json
npm run build -w packages/react
```

Manual check on https://medical-ui-kit.joemarkgimeno.com/components/task-list: groups Overdue,
Due now, Later, Done, Cancelled; tick a task and it moves to Done; "STAT" and "Urgent" words;
switch the look and Dense; the empty and loading lists below.
