  {
    name: 'vitals-chart-compact',
    exportName: 'VitalsChartCompact',
    title: 'Vitals Chart (compact)',
    designOf: 'vitals-chart',
    design: 'Compact',
    type: 'component',
    category: 'clinical',
    description:
      'A dashboard tile for one vital: the latest value large with its status in words and the change since the reading before, a small trend line on the reference band with flagged readings as dots, and the lowest and highest value of the period. A caption and a readings table carry the same for screen readers. Same props as Vitals Chart.',
    dependsOn: ['chart', 'skeleton', 'table', 'vitals-chart', 'vitals-card', 'medkit-utils', 'medkit-theme'],
    demo: VitalsChartCompactDemo,
    demoSource: vitalsChartCompactDemoSource,
    source: vitalsChartCompactSource,
    usage: `import { VitalsChartCompact } from '@/components/vitals-chart-compact'

<VitalsChartCompact
  kind="heartRate"
  points={[
    { at: '2026-12-12T08:00:00Z', value: 72 },
    { at: '2026-12-12T12:00:00Z', value: 104 },
    { at: '2026-12-12T16:00:00Z', value: 96 },
  ]}
/>`,
    props: [
      {
        name: 'kind',
        type: 'VitalKind | string',
        description: 'A built-in vital (label, unit, range from vitalDefinitions) or any string with label/unit.',
        required: true,
      },
      {
        name: 'points',
        type: 'VitalPoint[]',
        description: 'The same readings as Vitals Chart: at, value, optional status override.',
        required: true,
      },
      { name: 'label', type: 'string', description: 'Overrides the vital name.' },
      { name: 'unit', type: 'string', description: 'Overrides the unit.' },
      {
        name: 'range',
        type: 'VitalRange',
        description: 'Overrides the reference range; the band, the statuses and "Ref" come from it.',
      },
      { name: 'fractionDigits', type: 'number', description: 'Digits after the decimal point.' },
      { name: 'timeZone', type: 'string', description: 'IANA zone of the times in words and the table.' },
      { name: 'title', type: 'ReactNode', description: "Tile heading; the vital's label by default." },
      { name: 'actions', type: 'ReactNode', description: 'Buttons at the right of the heading.' },
      {
        name: 'showTable',
        type: 'boolean',
        description: 'Show the readings table under the tile (it is always there for screen readers).',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the tile.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description: 'Framed tile, no frame, or ring only. Classes are exported as vitalsChartCompactVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller value and a shorter trend line.' },
      {
        name: '...props',
        type: "ComponentProps<'figure'>",
        description: 'Forwarded to the root figure.',
      },
    ],
  },
