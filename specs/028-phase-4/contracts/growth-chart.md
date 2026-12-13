# growth-chart

## registry.json entry

```json
{
  "name": "growth-chart",
  "type": "registry:component",
  "title": "Growth Chart",
  "description": "A child's measurements plotted over the percentile curves of a reference the application supplies, with a measure switch, every reading in a table with its estimated percentile, the latest reading in words and the source named; default/plain/outline looks, dense. MedKit ships no reference data.",
  "dependencies": ["class-variance-authority", "recharts"],
  "registryDependencies": ["chart", "skeleton", "table", "toggle-group", "@medkit/medkit-utils"],
  "files": [
    { "path": "registry/medkit/growth-chart/growth-chart.tsx", "type": "registry:component" }
  ],
  "categories": ["clinical"]
}
```

## src/docs/registry.tsx

```tsx
import { GrowthChartDemo } from '@/demos/growth-chart'
import growthChartDemoSource from '@/demos/growth-chart.tsx?raw'
import growthChartSource from '@registry/medkit/growth-chart/growth-chart.tsx?raw'

  {
    name: 'growth-chart',
    exportName: 'GrowthChart',
    title: 'Growth Chart',
    type: 'component',
    category: 'clinical',
    description:
      "A child's measurements plotted over the percentile curves of a reference the application supplies (WHO, CDC or local tables), with a Measure switch when several references are given, every reading in a table with its estimated percentile, and the latest reading in words: \"Latest: 8.2 kg at 9 m, about the 55th percentile of <source>.\" The percentile is interpolated between the curves, a display aid rather than a clinical calculation. MedKit ships no reference data; the demo draws illustrative curves.",
    dependsOn: ['chart', 'skeleton', 'table', 'toggle-group', 'medkit-utils'],
    demo: GrowthChartDemo,
    demoSource: growthChartDemoSource,
    source: growthChartSource,
    usage: `import { GrowthChart } from '@/components/growth-chart'

<GrowthChart
  measurements={[
    { ageMonths: 0, value: 3.4, takenAt: '2026-03-01' },
    { ageMonths: 6, value: 6.9, takenAt: '2026-09-01' },
    { ageMonths: 9, value: 8.2, takenAt: '2026-12-01' },
  ]}
  reference={{
    measure: 'weight',
    sex: 'female',
    source: 'WHO 2006',
    curves: [
      { percentile: 3, points: [{ ageMonths: 0, value: 2.4 }, { ageMonths: 12, value: 7.0 }] },
      { percentile: 50, points: [{ ageMonths: 0, value: 3.2 }, { ageMonths: 12, value: 8.9 }] },
      { percentile: 97, points: [{ ageMonths: 0, value: 4.2 }, { ageMonths: 12, value: 11.5 }] },
    ],
    ageRange: [0, 24],
  }}
/>

// several measures: one list per measure and a Measure switch
<GrowthChart measurements={{ weight, length }} references={[weightRef, lengthRef]} measure="weight" />`,
    props: [
      {
        name: 'measurements',
        type: 'GrowthMeasurement[] | Partial<Record<GrowthMeasure, GrowthMeasurement[]>>',
        description: 'Readings (ageMonths, value, takenAt, note); or one list per measure with several references.',
        required: true,
      },
      { name: 'reference', type: 'GrowthReference', description: 'measure, sex, source, curves (percentile, points by age), ageRange.' },
      { name: 'references', type: 'GrowthReference[]', description: 'Several references: a Measure switch picks one.' },
      { name: 'measure', type: "'weight' | 'length' | 'headCircumference' | 'bmi'", description: "The measure shown first; defaults to the first reference's." },
      { name: 'ageRange', type: '[number, number]', description: "Age span to draw in months; defaults to the reference's." },
      { name: 'locale', type: 'string', description: 'Locale for dates in the table.' },
      { name: 'height', type: 'number', description: "Plot height in pixels; defaults to the variant's." },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "<measure> for age".' },
      { name: 'actions', type: 'ReactNode', description: 'Buttons at the right of the heading.' },
      { name: 'onSelect', type: '(measurement: GrowthMeasurement) => void', description: 'Called from a table row (click, Enter, Space) or a point on the plot.' },
      { name: 'showPercentileTable', type: 'boolean', description: 'Readings table under the plot; default shown unless dense (always there for screen readers).' },
      { name: 'loading', type: 'boolean', description: 'Busy skeleton.' },
      { name: 'variant', type: "'default' | 'plain' | 'outline'", description: 'Look, from growthChartVariants.' },
      { name: 'dense', type: 'boolean', description: 'Shorter plot, tighter spacing, table on request.' },
      { name: '...props', type: "ComponentProps<'section'>", description: 'Forwarded to the root section.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/growth-chart/growth-chart'
```
