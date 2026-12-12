# Quickstart: Patient Card

Prerequisites: Node 22 (`. ~/.nvm/nvm.sh && nvm use 22`) or the live dev container.

```sh
npm test -- patient-card            # unit tests next to the item
npm run lint && npm run format:check && npm run typecheck
npm run registry:build && ls apps/www/public/r/patient-card.json
npm run build -w packages/react     # npm bundle includes the new export
```

Manual check on https://medical-ui-kit.joemarkgimeno.com/components/patient-card:

1. Three fictional cards render in a grid; the first shows allergies, a DNR code status, airborne
   precautions and an alert as labelled badges.
2. Switch the look (Default / Plain / Outline) and toggle Dense: the same text stays, only the
   frame and spacing change; dense drops the facts list.
3. Tab to a card, press Enter: the readout names the patient. Click the card's action button:
   the readout does not change.
4. Monochrome check (browser grayscale filter): every flag is still identifiable by its words.
