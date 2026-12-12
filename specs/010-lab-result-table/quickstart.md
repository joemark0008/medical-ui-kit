# Quickstart: Lab Result Table

Prerequisites: Node 22 (`. ~/.nvm/nvm.sh && nvm use 22`) or the live dev container.

```sh
npm test -- lab-result-table medkit     # item tests and the shared record tests
npm run lint && npm run format:check && npm run typecheck
npm run registry:build -w apps/www && ls apps/www/public/r/lab-result-table.json
npm run build -w packages/react         # npm bundle includes the new export
```

Manual check on https://medical-ui-kit.joemarkgimeno.com/components/lab-result-table:

1. Two panel headings read the panel name, "Collected <time>", the specimen and the lab; rows
   below show test, code, value with unit, reference, flag word and collected time.
2. Numeric values are right aligned; "See note" is left aligned and verbatim. The potassium
   row reads "Critical high" with an icon and a tint; the platelets row reads "Low".
3. The preliminary and corrected rows carry their word beside the test name; the cancelled
   row is muted with no flag word.
4. Switch the look (Default / Plain / Striped / Grid), toggle Dense and switch grouping: same
   columns, same words.
5. Click the Test header: rows reorder inside each panel; click again to reverse. Click a
   row: the readout names the test; Tab and Enter do the same.
6. The two small tables beneath show placeholder rows and "No results".
