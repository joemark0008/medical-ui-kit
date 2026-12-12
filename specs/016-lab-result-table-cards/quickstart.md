# Quickstart: Lab Result Table (cards design)

## Prerequisites

```sh
cd /root/project/medical-ui-kit && . ~/.nvm/nvm.sh && nvm use 22
```

## Validate

```sh
npx vitest run apps/www/registry/medkit/lab-result-table-cards   # item tests
npm run lint && npm run format:check && npm run typecheck && npm test
npm run registry:build -w apps/www && ls apps/www/public/r/lab-result-table-cards.json
npm run build -w packages/react
```

## See it

- Docs page: `/components/lab-result-table-cards` (Designs switcher: Table / Cards; sidebar
  nests it under Lab Result Table). Use the preview's Mobile viewport for one column.
- Expected: three panel headings, one card per result, "Critical high" with an icon on
  Potassium and a tinted card, a bar on numeric two-bounded ranges, text only on Glucose
  ("70–99 fasting") and Creatinine ("≤ 1.2"); Dense removes bars and notes; "One list"
  removes the headings; clicking a card updates the "Selected:" readout; the Open action does
  not change the selection.
