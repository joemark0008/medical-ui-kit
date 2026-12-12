# Quickstart: Vitals Chart

```sh
npm test -w apps/www -- --run vitals-chart
npm run lint && npm run format:check && npm run typecheck
npm run registry:build && ls apps/www/public/r/vitals-chart.json
npm run build -w packages/react
```

Manual check on https://medical-ui-kit.joemarkgimeno.com/components/vitals-chart: the heart
rate line crosses the green band and the dashed critical line with larger coloured points;
hover a point for the time, value and word; toggle Table; temperature, SpO₂, respiratory rate
and lactate tiles; the empty and loading tiles; grayscale check: flagged points still read
from size and the table words.
