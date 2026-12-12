# Quickstart: Medication List (table design)

Prerequisites: Node 22 (`. ~/.nvm/nvm.sh && nvm use 22`) or the live dev container.

```sh
npm test -- medication-list-table
npm run lint && npm run format:check && npm run typecheck
npm run registry:build -w apps/www && ls apps/www/public/r/medication-list-table.json
npm run build -w packages/react     # npm bundle includes the new export
```

Manual check on https://medical-ui-kit.joemarkgimeno.com/components/medication-list-table:

1. The Designs switcher shows List and Table on this page and on the Medication List page;
   the sidebar nests Table under Medication List.
2. Group heading rows read "Active (4)", "As needed (2)", "Held (1)", "Discontinued (2)";
   the insulin and warfarin rows show "High alert"; warfarin's Status cell says "Held".
3. Click "Medication": rows reorder inside each group and the header arrow flips on a
   second click; "Started" puts undated rows last.
4. Switch the look (Default / Plain / Striped / Grid) and toggle Dense: same columns and
   words; Dense drops the notes and the Indication column.
5. Click a row: the readout names the medication; Tab to a row and press Enter or Space for
   the same; clicking "Open" in the Actions column does not change the selection.
6. Below: the loading table shows placeholder rows; "No current medications" and
   "Medications not reconciled" show as single full-width rows.
