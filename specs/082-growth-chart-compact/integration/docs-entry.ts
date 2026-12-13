  {
    name: 'growth-chart-compact',
    exportName: 'GrowthChartCompact',
    title: 'Growth Chart (compact)',
    type: 'component',
    category: 'clinical',
    designOf: 'growth-chart',
    design: 'Compact',
    description:
      'Summary design of the growth chart: one tile per measure the references cover with the latest value and age, the percentile in words ("55th percentile"), the change since the previous visit ("+1.3 kg since 6 m (was 62nd percentile)") and a small sparkline of the percentile over time. Every reading is in a table for screen readers, shown on request. Same props and reference data as the chart; the percentile is an interpolated display aid, not a clinical calculation.',
    dependsOn: ['button', 'chart', 'skeleton', 'table', 'growth-chart', 'medkit-utils', 'medkit-theme'],
    demo: GrowthChartCompactDemo,
    demoSource: growthChartCompactDemoSource,
    source: growthChartCompactSource,
    usage: `import { GrowthChartCompact } from '@/components/growth-chart-compact'

<GrowthChartCompact
  measurements={{ weight: weightReadings, length: lengthReadings, headCircumference: headReadings }}
  references={[weightForAge, lengthForAge, headForAge]}
  measure="weight"
  onSelect={(m) => openGrowthChart(m)}
/>`,
    props: [
      {
        name: 'measurements',
        type: 'GrowthMeasurement[] | Partial<Record<GrowthMeasure, GrowthMeasurement[]>>',
        description:
          'Readings (ageMonths, value, takenAt, note); or one list per measure with several references.',
        required: true,
      },
      {
        name: 'reference',
        type: 'GrowthReference',
        description: 'measure, sex, source, curves (percentile, points by age), ageRange.',
      },
      {
        name: 'references',
        type: 'GrowthReference[]',
        description: 'Several references: one tile per measure.',
      },
      {
        name: 'measure',
        type: "'weight' | 'length' | 'headCircumference' | 'bmi'",
        description: 'The measure whose tile comes first.',
      },
      {
        name: 'ageRange',
        type: '[number, number]',
        description: "Age span of the sparklines in months; defaults to the reference's.",
      },
      { name: 'locale', type: 'string', description: 'Locale for dates in the table.' },
      {
        name: 'height',
        type: 'number',
        description: "Sparkline height in pixels; defaults to the variant's.",
      },
      {
        name: 'title',
        type: 'ReactNode',
        description: 'Heading; defaults to "Growth summary".',
      },
      { name: 'actions', type: 'ReactNode', description: 'Buttons at the right of the heading.' },
      {
        name: 'onSelect',
        type: '(measurement: GrowthMeasurement) => void',
        description: 'Adds a View button to each tile that hands back its latest reading.',
      },
      {
        name: 'showPercentileTable',
        type: 'boolean',
        description: 'Show the readings table under the tiles (always there for screen readers).',
      },
      { name: 'loading', type: 'boolean', description: 'Busy skeleton tiles.' },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'outline'",
        description:
          'Look: framed card (default), plain tiles, or ring only. Classes are exported as growthChartCompactVariants.',
      },
      {
        name: 'dense',
        type: 'boolean',
        description: 'Smaller tiles and sparklines, tighter spacing.',
      },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section; className is merged.',
      },
    ],
  },
