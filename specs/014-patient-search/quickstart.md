# Quickstart: Patient Search

Prerequisites: Node 22 (`. ~/.nvm/nvm.sh && nvm use 22`) or the live dev container.

```sh
npm test -- patient-search          # item tests
npm test -- medkit                  # lib tests incl. matchPatients
npm run lint && npm run format:check && npm run typecheck
npm run registry:build -w apps/www && ls apps/www/public/r/patient-search.json
npm run build -w packages/react
```

Manual check on https://medical-ui-kit.joemarkgimeno.com/components/patient-search:

1. The box shows three recent patients. Type "ma": rows for every name or MRN containing
   "ma" appear with the hit marked; "MRN-000" lists MRN matches first.
2. Press ArrowDown, then Enter: the readout names the second row.
3. Type one character: "Type at least 2 characters". Type "zz": "No patients match".
4. Toggle "Simulate loading": placeholder rows. Switch looks (Default / Plain / Inline): the
   inline look shows the input alone until you type.
5. "Open in dialog" shows the plain look inside a shadcn Dialog; picking closes it.
