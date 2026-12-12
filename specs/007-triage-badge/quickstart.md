# Quickstart: Triage Badge

Prerequisites: Node 22 (`. ~/.nvm/nvm.sh && nvm use 22`) or the live dev container.

```sh
npm test -- triage-badge medkit     # item tests and the shared vocabulary tests
npm run lint && npm run format:check && npm run typecheck
npm run registry:build -w apps/www && ls apps/www/public/r/triage-badge.json
npm run build -w packages/react     # npm bundle includes the new export
```

Manual check on https://medical-ui-kit.joemarkgimeno.com/components/triage-badge:

1. Five badges "1 Resuscitation" to "5 Non-urgent"; 1-2 red, 3 amber, 4-5 green.
2. Switch the look (Default / Solid / Outline) and toggle Dense: the same text stays.
3. The worklist table shows a dense badge per row; the custom-scale row reads Manchester words.
4. Monochrome check (browser grayscale filter): every level is identifiable from the number
   and word.
