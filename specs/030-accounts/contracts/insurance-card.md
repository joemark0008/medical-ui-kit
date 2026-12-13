# insurance-card

## registry.json entry

```json
{
  "name": "insurance-card",
  "type": "registry:component",
  "title": "Insurance Card",
  "description": "The coverage on file on a card: primary, secondary, tertiary in order, each with payer, plan, member and group numbers, policy holder and relationship, priority and status in words with an icon (active, pending verification, inactive, expired), the effective period, copay, payer phone as a call link and note; a summary in the header, \"Self-pay\" and \"No coverage on file\" when empty, loading rows, an actions slot and selectable plans; InsuranceCoverageItem renders one plan standalone; default/plain/outline looks, dense one-line rows.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "badge",
    "card",
    "skeleton",
    "@medkit/medkit-utils",
    "@medkit/medkit-theme"
  ],
  "files": [
    {
      "path": "registry/medkit/insurance-card/insurance-card.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["patient"]
}
```

## src/docs/registry.tsx

```tsx
import { InsuranceCardDemo } from '@/demos/insurance-card'
import insuranceCardDemoSource from '@/demos/insurance-card.tsx?raw'
import insuranceCardSource from '@registry/medkit/insurance-card/insurance-card.tsx?raw'

  {
    name: 'insurance-card',
    exportName: 'InsuranceCard',
    title: 'Insurance Card',
    type: 'component',
    category: 'patient',
    description:
      'Coverage on file: payer, plan, member and group numbers, policy holder, priority and status in words with an icon, effective period, copay and payer phone. Primary first; empty, loading and selectable states and an actions slot.',
    dependsOn: ['badge', 'card', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: InsuranceCardDemo,
    demoSource: insuranceCardDemoSource,
    source: insuranceCardSource,
    usage: `import { InsuranceCard } from '@/components/insurance-card'

<InsuranceCard
  coverage={[
    { payer: 'Example Health Plan', planName: 'Gold', memberId: 'EHP-000123', status: 'active' },
    { payer: 'Second Mutual', memberId: 'SM-42', priority: 'secondary', status: 'pending' },
  ]}
/>`,
    props: [
      { name: 'coverage', type: 'InsuranceCoverage[]', description: 'The plans, from medkit-utils.', required: true },
      { name: 'sort', type: '\'priority\' | \'none\'', description: 'priority (default): primary, secondary, tertiary. none: the order given.' },
      { name: 'onSelect', type: '(coverage: InsuranceCoverage) => void', description: 'Makes each payer a button that reports the plan.' },
      { name: 'title', type: 'ReactNode', description: 'Card title; defaults to "Insurance".' },
      { name: 'actions', type: 'ReactNode', description: 'Rendered in the card header.' },
      { name: 'loading', type: 'boolean', description: 'Shows skeleton rows instead of the plans.' },
      { name: 'loadingRows', type: 'number', description: 'Skeleton rows while loading.' },
      { name: 'variant', type: '\'default\' | \'plain\' | \'outline\'', description: 'Look, from insuranceCardVariants.' },
      { name: 'dense', type: 'boolean', description: 'One line per plan: payer, member number, priority and status.' },
      { name: '...props', type: 'ComponentProps<typeof Card>', description: 'Forwarded to the card.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/insurance-card/insurance-card'
```
