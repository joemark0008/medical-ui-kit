# Quickstart: Bed Board

```sh
npm test -w apps/www -- --run bed-board medkit
npm run lint && npm run format:check && npm run typecheck
npm run registry:build && ls apps/www/public/r/bed-board.json
npm run build -w packages/react
```

Manual check on https://medical-ui-kit.joemarkgimeno.com/components/bed-board: bays A, B and
Side rooms; every tile has a status word; occupied tiles show a triage badge and "LOS"; switch
the look and Dense; click a tile to see the readout; the empty and loading boards below.
