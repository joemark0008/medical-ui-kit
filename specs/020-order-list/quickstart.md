# Quickstart: Order List

```sh
npm test -w apps/www -- --run order-list medkit
npm run lint && npm run format:check && npm run typecheck
npm run registry:build && ls apps/www/public/r/order-list.json
npm run build -w packages/react
```

Manual check on https://medical-ui-kit.joemarkgimeno.com/components/order-list: groups
Medication, Lab, Imaging, Procedure, Diet, Nursing, Consult; STAT insulin first; switch the
grouping, the look and Dense; "Show 3 more"; the empty and loading lists below.
