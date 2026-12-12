# Quickstart: Clinical Note

```sh
npm test -w apps/www -- --run clinical-note medkit
npm run lint && npm run format:check && npm run typecheck
npm run registry:build && ls apps/www/public/r/clinical-note.json
npm run build -w packages/react
```

Manual check on https://medical-ui-kit.joemarkgimeno.com/components/clinical-note: the signed
progress note with four SOAP sections and a numbered plan on separate lines; the draft nursing
note folds with "Show less"; the amended consult note starts collapsed; switch the look and
Dense; the loading note at the bottom.
