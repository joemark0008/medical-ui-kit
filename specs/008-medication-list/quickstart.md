# Quickstart: Medication List

Prerequisites: Node 22 (`. ~/.nvm/nvm.sh && nvm use 22`) or the live dev container.

```sh
npm test -- medication-list medkit  # item tests and the shared record tests
npm run lint && npm run format:check && npm run typecheck
npm run registry:build -w apps/www && ls apps/www/public/r/medication-list.json
npm run build -w packages/react     # npm bundle includes the new export
```

Manual check on https://medical-ui-kit.joemarkgimeno.com/components/medication-list:

1. Groups read Active, As needed, Held, Discontinued; the header counts the orders.
2. Insulin rows show "High alert"; the warfarin row shows "Held" and its reason.
3. Switch the look (Default / Plain / Outline) and toggle Dense: same rows, same words.
4. Click a row: the readout names the medication; Tab and Enter do the same.
5. The empty and loading examples show "No medications recorded" and placeholder rows.
