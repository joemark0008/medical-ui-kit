# Quickstart: Problem List

Prerequisites: Node 22 (`. ~/.nvm/nvm.sh && nvm use 22`) or the live dev container.

```sh
npm test -- problem-list medkit     # item tests and the shared record tests
npm run lint && npm run format:check && npm run typecheck
npm run registry:build -w apps/www && ls apps/www/public/r/problem-list.json
npm run build -w packages/react     # npm bundle includes the new export
```

Manual check on https://medical-ui-kit.joemarkgimeno.com/components/problem-list:

1. Groups read Active, Chronic, Inactive, Resolved with a count each; the header counts the
   current problems.
2. Coded rows show "ICD-10 E11.9" in monospace; the severe row shows the word "Severe".
3. Switch the look (Default / Plain / Striped), toggle Dense and switch grouping: same rows,
   same words.
4. Click a row: the readout names the problem; Tab and Enter do the same. "Show N more" reveals
   the rest.
5. The side examples read "No active problems" with its recorded line, "Problems not assessed",
   and placeholder rows.
