# service-grid

## registry.json entry

```json
{
  "name": "service-grid",
  "type": "registry:component",
  "title": "Service Grid",
  "description": "Services and specialties of a clinic as cards with an icon or initial, name, summary, the word Featured and a link; optional grouping by department with a sub-heading per group, a department filter, a cap with \"Show all N services\", and cards as buttons when onSelect is given; default/muted/plain looks and dense.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": ["badge", "button", "toggle-group", "@medkit/medkit-utils"],
  "files": [
    { "path": "registry/medkit/service-grid/service-grid.tsx", "type": "registry:component" }
  ],
  "categories": ["site"]
}
```

## src/docs/registry.tsx

```tsx
import { ServiceGridDemo } from '@/demos/service-grid'
import serviceGridDemoSource from '@/demos/service-grid.tsx?raw'
import serviceGridSource from '@registry/medkit/service-grid/service-grid.tsx?raw'

  {
    name: 'service-grid',
    exportName: 'ServiceGrid',
    title: 'Service Grid',
    type: 'component',
    category: 'site',
    description:
      'Services and specialties as cards with an icon, summary and link, grouped by department when asked, with a department filter and a "Show all" cap. Cards become buttons when onSelect is given and they have no link.',
    dependsOn: ['badge', 'button', 'toggle-group', 'medkit-utils'],
    demo: ServiceGridDemo,
    demoSource: serviceGridDemoSource,
    source: serviceGridSource,
    usage: `import { ServiceGrid } from '@/components/service-grid'

<ServiceGrid
  intro="Care for the whole family, under one roof."
  services={[
    { id: 'cardio', name: 'Cardiology', summary: 'Heart and vascular care.', department: 'Specialist clinics', icon: HeartPulse, href: '/services/cardiology', featured: true },
    { id: 'lab', name: 'Laboratory', summary: 'Blood tests with same-day results.', department: 'Diagnostics', href: '/services/laboratory' },
  ]}
  grouped
  filterable
  max={6}
/>`,
    props: [
      {
        name: 'services',
        type: 'Service[]',
        description: 'id, name, summary, department, icon, href, featured.',
        required: true,
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Our services".' },
      { name: 'headingLevel', type: '2 | 3', description: 'Element of the heading; cards use the next level.' },
      { name: 'intro', type: 'ReactNode', description: 'One or two sentences under the heading.' },
      { name: 'grouped', type: 'boolean', description: 'Group the cards by department with a sub-heading per group.' },
      { name: 'filterable', type: 'boolean', description: 'Department toggle group above the cards ("All" first).' },
      { name: 'columns', type: '2 | 3 | 4', description: 'Columns on wide screens; one on phones.' },
      {
        name: 'onSelect',
        type: '(service) => void',
        description: 'Makes cards without an href buttons (click, Enter, Space); cards with an href stay links.',
      },
      { name: 'max', type: 'number', description: 'Cards shown until "Show all N services" is pressed.' },
      { name: 'footer', type: 'ReactNode', description: 'Rendered after the cards.' },
      { name: 'variant', type: "'default' | 'muted' | 'plain'", description: 'Look, from serviceGridVariants.' },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing, no summaries.' },
      { name: '...props', type: "ComponentProps<'section'>", description: 'Forwarded to the root section.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/service-grid/service-grid'
```
