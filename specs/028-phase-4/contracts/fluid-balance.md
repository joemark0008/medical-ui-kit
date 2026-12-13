# fluid-balance

## registry.json entry

```json
{
  "name": "fluid-balance",
  "type": "registry:component",
  "title": "Fluid Balance",
  "description": "Intake and output chart: every recorded volume in time order, optional grouping by shift with subtotals, intake, output and balance totals with the sign in words, totals per kind, row selection and an inline add form; default/plain/striped looks, dense.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "button",
    "field",
    "input",
    "radio-group",
    "select",
    "skeleton",
    "table",
    "@medkit/medkit-utils"
  ],
  "files": [
    { "path": "registry/medkit/fluid-balance/fluid-balance.tsx", "type": "registry:component" }
  ],
  "categories": ["clinical"]
}
```

## src/docs/registry.tsx

```tsx
import { FluidBalanceDemo } from '@/demos/fluid-balance'
import fluidBalanceDemoSource from '@/demos/fluid-balance.tsx?raw'
import fluidBalanceSource from '@registry/medkit/fluid-balance/fluid-balance.tsx?raw'

  {
    name: 'fluid-balance',
    exportName: 'FluidBalance',
    title: 'Fluid Balance',
    type: 'component',
    category: 'clinical',
    description:
      'Intake and output chart: every recorded volume in time order, optionally grouped by shift with subtotals, the intake, output and balance totals (the balance is intake minus output, a number with a sign and the word positive, negative or even), totals per kind, and an inline form to add an entry. Entries outside the period are ignored.',
    dependsOn: ['button', 'field', 'input', 'radio-group', 'select', 'skeleton', 'table', 'medkit-utils'],
    demo: FluidBalanceDemo,
    demoSource: fluidBalanceDemoSource,
    source: fluidBalanceSource,
    usage: `import { FluidBalance } from '@/components/fluid-balance'

<FluidBalance
  entries={[
    { at: '2026-12-12T08:00:00Z', kind: 'oral', volumeMl: 200, recordedBy: 'RN Cruz' },
    { at: '2026-12-12T08:00:00Z', kind: 'iv', label: '0.9% NaCl', volumeMl: 500 },
    { at: '2026-12-12T12:00:00Z', kind: 'urine', volumeMl: 350 },
  ]}
  periodStart="2026-12-12T07:00:00Z"
  periodEnd="2026-12-13T07:00:00Z"
  timeZone="Asia/Manila"
  groupBy="shift"
  onAdd={(entry) => save(entry)}
/>`,
    props: [
      {
        name: 'entries',
        type: 'FluidEntry[]',
        description:
          'at, kind (oral, iv, enteral, blood, urine, stool, emesis, drain, blood-loss, other-intake, other-output, or any string with direction), direction, label, volumeMl, route, recordedBy, note.',
        required: true,
      },
      { name: 'periodStart', type: 'DateInput', description: 'Entries before it are ignored.' },
      { name: 'periodEnd', type: 'DateInput', description: 'Entries at or after it are ignored.' },
      { name: 'timeZone', type: 'string', description: 'Zone for times and shift boundaries; defaults to the viewer\'s.' },
      { name: 'locale', type: 'string', description: 'Locale for times and volumes.' },
      { name: 'groupBy', type: "'none' | 'shift'", description: 'Group rows by shift with a subtotal per group.' },
      { name: 'shifts', type: 'string[]', description: "Shift boundaries as HH:MM; the last wraps past midnight (default ['07:00', '19:00'])." },
      { name: 'shiftNames', type: 'string[]', description: "Names of the shifts (default ['Day', 'Night'])." },
      { name: 'onAdd', type: '(entry: FluidEntry) => void', description: 'Shows the add form; receives a valid entry (volume above 0).' },
      { name: 'onSelect', type: '(entry: FluidEntry) => void', description: 'Rows become selectable by click, Enter or Space.' },
      { name: 'showTotalsByKind', type: 'boolean', description: 'Totals per kind under the table (default true).' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Fluid balance".' },
      { name: 'actions', type: 'ReactNode', description: 'Buttons at the right of the heading.' },
      { name: 'now', type: 'Date', description: "Default time of the add form; defaults to now." },
      { name: 'loading', type: 'boolean', description: 'Busy skeleton.' },
      { name: 'emptyMessage', type: 'ReactNode', description: 'Shown with no entries in the period.' },
      { name: 'variant', type: "'default' | 'plain' | 'striped'", description: 'Look, from fluidBalanceVariants.' },
      { name: 'dense', type: 'boolean', description: 'Tighter rows, smaller type, no note column.' },
      { name: '...props', type: "ComponentProps<'section'>", description: 'Forwarded to the root section.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/fluid-balance/fluid-balance'
```
