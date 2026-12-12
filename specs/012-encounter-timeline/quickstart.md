# Quickstart: Encounter Timeline

Prerequisites: Node 22 (`. ~/.nvm/nvm.sh && nvm use 22`) or the live dev container.

```sh
npm test -- encounter-timeline medkit   # item tests and the shared record tests
npm run lint && npm run format:check && npm run typecheck
npm run registry:build -w apps/www && ls apps/www/public/r/encounter-timeline.json
npm run build -w packages/react         # npm bundle includes the new export
```

Manual check on https://medical-ui-kit.joemarkgimeno.com/components/encounter-timeline:

1. The history shows five day headings, newest first, each with its events: time of day,
   kind icon and word, title, summary, location, clinician; one result carries "Needs
   attention", one procedure reads "Cancelled" in muted text, two events show tags.
2. Switch the look (Default / Plain), toggle Dense (one line per event, smaller headings),
   switch the order (Oldest first reverses days and events).
3. Press kinds in the filter: only those kinds remain and empty days vanish; with nothing
   pressed the card reads "No encounters match the filter".
4. Click a row: the readout names the event; Tab and Enter do the same.
5. The chart-overview example shows four events and "Show 8 more"; the last cards show
   placeholder rows and "No encounters recorded".
