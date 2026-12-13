# insurance-list

## registry.json entry

```json
{
  "name": "insurance-list",
  "type": "registry:component",
  "title": "Insurance List",
  "description": "Accepted insurers and payment options for a clinic website: insurers grouped by scheme (HMO, Government, …) with plans as badges or \"All plans\", notes and links, a live search with a results line, a payment options list, a note line; default/muted/plain looks and a dense mode; \"No insurers listed\" when empty.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": ["badge", "input", "@medkit/medkit-utils"],
  "files": [
    { "path": "registry/medkit/insurance-list/insurance-list.tsx", "type": "registry:component" }
  ],
  "categories": ["site"]
}
```

## DocsItem (src/docs/registry.tsx)

```tsx
import { InsuranceListDemo } from '@/demos/insurance-list'
import insuranceListDemoSource from '@/demos/insurance-list.tsx?raw'
import insuranceListSource from '@registry/medkit/insurance-list/insurance-list.tsx?raw'

  {
    name: 'insurance-list',
    exportName: 'InsuranceList',
    title: 'Insurance List',
    type: 'component',
    category: 'site',
    description:
      'Accepted insurers and payment options for a clinic website: insurers grouped by scheme with plans, notes and links, a live search, a payment options list and a note. Says "No insurers listed" when empty.',
    dependsOn: ['badge', 'input', 'medkit-utils'],
    demo: InsuranceListDemo,
    demoSource: insuranceListDemoSource,
    source: insuranceListSource,
    usage: `import { InsuranceList } from '@/components/insurance-list'

<InsuranceList
  insurers={[
    { id: 'i1', name: 'Lakambini HealthPlan', group: 'HMO', plans: ['Gold', 'Silver'] },
    { id: 'i2', name: 'National health scheme', group: 'Government', note: 'Bring your member ID.' },
  ]}
  paymentOptions={['Cash', 'Cards', 'GCash']}
  note="Coverage depends on your plan."
  searchable
/>`,
    props: [
      {
        name: 'insurers',
        type: 'Insurer[]',
        description: 'id, name, group, plans, note, href. Grouped with groupInsurers, searched with matchInsurers.',
        required: true,
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Insurance and payment".' },
      { name: 'note', type: 'ReactNode', description: 'Short line under the heading.' },
      { name: 'paymentOptions', type: 'string[]', description: 'Ways to pay, listed after the insurers.' },
      { name: 'searchable', type: 'boolean', description: 'Search box that filters live; a status line reads "N insurers" or "No insurers match".' },
      { name: 'grouped', type: 'boolean', description: 'Group under the insurer group heading. Default true.' },
      { name: 'columns', type: '1 | 2 | 3', description: 'Columns on wide viewports. Default 2.' },
      { name: 'headingLevel', type: '2 | 3 | 4', description: 'Heading level of the title; groups are one below. Default 2.' },
      { name: 'variant', type: "'default' | 'muted' | 'plain'", description: 'Look, from insuranceListVariants.' },
      { name: 'dense', type: 'boolean', description: 'Tighter rows; insurer notes hidden.' },
      { name: '...props', type: "ComponentProps<'section'>", description: 'Forwarded to the root section.' },
    ],
  },
```

## npm export (packages/react/src/index.ts)

```ts
export * from '@registry/medkit/insurance-list/insurance-list'
```
