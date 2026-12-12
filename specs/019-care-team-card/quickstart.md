# Quickstart: Care Team Card

```sh
npm test -w apps/www -- --run care-team-card medkit
npm run lint && npm run format:check && npm run typecheck
npm run registry:build && ls apps/www/public/r/care-team-card.json
npm run build -w packages/react
```

Manual check on https://medical-ui-kit.joemarkgimeno.com/components/care-team-card: the primary
nurse is first with "Primary" and "On call"; phone and email are links; "Show 2 more"; switch
the look and Dense; the empty and loading cards beside it.
