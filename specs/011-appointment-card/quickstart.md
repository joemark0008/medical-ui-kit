# Quickstart: Appointment Card

Prerequisites: Node 22 (`. ~/.nvm/nvm.sh && nvm use 22`) or the live dev container.

```sh
npm test -- appointment-card medkit     # item tests and the shared record tests
npm run lint && npm run format:check && npm run typecheck
npm run registry:build -w apps/www && ls apps/www/public/r/appointment-card.json
npm run build -w packages/react         # npm bundle includes the new export
```

Manual check on https://medical-ui-kit.joemarkgimeno.com/components/appointment-card:

1. Six cards read the start and end time with the duration, the status word, the facts (type,
   modality with icon, location, provider, reason) and the patient line; one shows an acuity
   badge beside the patient name.
2. Checked-in and in-progress read in the green tone; cancelled and no-show read muted with
   their word; a past "Scheduled" appointment stays "Scheduled".
3. Switch the look (Default / Plain / Outline) and toggle Dense: same words, one row per
   appointment when dense.
4. Click a card: the readout names the patient and time; Tab and Enter do the same. Click an
   action button (Check in, Join): the readout does not change.
5. The portal section shows a card with no patient line and a "Join video visit" button; the
   last card shows placeholder shapes.
