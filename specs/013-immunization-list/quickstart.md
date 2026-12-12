# Quickstart: Immunization List

Prerequisites: Node 22 (`. ~/.nvm/nvm.sh && nvm use 22`) or the live dev container.

```sh
npm test -- immunization-list medkit   # item tests and the shared record tests
npm run lint && npm run format:check && npm run typecheck
npm run registry:build -w apps/www && ls apps/www/public/r/immunization-list.json
npm run build -w packages/react         # npm bundle includes the new export
```

Manual check on https://medical-ui-kit.joemarkgimeno.com/components/immunization-list:

1. The record shows five vaccine headings with dose counts ("3 of 3", "1 of 2", "2 doses"),
   the doses oldest first with pending ones last; the header reads the status counts; one dose
   reads "Overdue" in the abnormal tone with a clock-calendar icon, one "Due", one "Refused"
   muted with its reason, one "Contraindicated", one "Not given".
2. Switch the look (Default / Plain / Striped), toggle Dense (one line per dose, no frame),
   switch the grouping (One list: newest first, vaccine name leading each row).
3. Click a row: the readout names the vaccine and dose; Tab and Enter do the same.
4. The chart-summary example shows four entries and "Show 6 more"; the last cards read "No
   immunizations recorded · Recorded 10 Feb 2026 by Dr Reyes", "Immunization history not
   available", and placeholder rows.
