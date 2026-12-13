  {
    name: 'service-grid-list',
    exportName: 'ServiceGridList',
    title: 'Service Grid (list)',
    designOf: 'service-grid',
    design: 'List',
    type: 'component',
    category: 'site',
    description:
      'Services as a ruled list: icon, name, summary, "Featured" in words and a link arrow per row, grouped under department sub-headings when asked. Same props as Service Grid: department filter, "Show all" cap, rows as buttons with onSelect.',
    dependsOn: ['button', 'toggle-group', 'service-grid', 'medkit-utils'],
    demo: ServiceGridListDemo,
    demoSource: serviceGridListDemoSource,
    source: serviceGridListSource,
    usage: `import { ServiceGridList } from '@/components/service-grid-list'

<ServiceGridList
  services={[
    { id: 'cardio', name: 'Cardiology', summary: 'Heart and vascular care.', department: 'Specialist clinics', icon: HeartPulse, href: '/services/cardiology', featured: true },
    { id: 'lab', name: 'Laboratory', summary: 'Blood tests with same-day results.', department: 'Diagnostics', href: '/services/laboratory' },
  ]}
  grouped
  filterable
/>`,
    props: [
      {
        name: 'services',
        type: 'Service[]',
        description: 'The same records as Service Grid: id, name, summary, department, icon, href, featured.',
        required: true,
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Our services".' },
      {
        name: 'headingLevel',
        type: '2 | 3',
        description: 'Element of the heading; rows use the next level.',
      },
      { name: 'intro', type: 'ReactNode', description: 'One or two sentences under the heading.' },
      {
        name: 'grouped',
        type: 'boolean',
        description: 'One list per department with a sub-heading each.',
      },
      {
        name: 'filterable',
        type: 'boolean',
        description: 'Department toggle group above the list ("All" first).',
      },
      {
        name: 'onSelect',
        type: '(service) => void',
        description:
          'Makes rows without an href buttons (click, Enter, Space); rows with an href stay links.',
      },
      { name: 'max', type: 'number', description: 'Rows shown until "Show all N services" is pressed.' },
      { name: 'footer', type: 'ReactNode', description: 'Rendered after the list.' },
      {
        name: 'columns',
        type: '2 | 3 | 4',
        description: 'Accepted so the grid and list swap freely; the list is one column.',
      },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description:
          'Framed list (default), muted band, or rules only. Classes are exported as serviceGridListVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter rows, no summaries.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
