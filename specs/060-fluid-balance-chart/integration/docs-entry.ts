  {
    name: 'fluid-balance-chart',
    exportName: 'FluidBalanceChart',
    title: 'Fluid Balance (chart)',
    designOf: 'fluid-balance',
    design: 'Chart',
    type: 'component',
    category: 'clinical',
    description:
      'Intake and output on the shadcn chart: intake per hour (or per shift) as bars above zero, output below, and a running-balance line. The intake and output totals and the balance as a signed number and a word sit above; a table of every bucket is there for screen readers. Same props as Fluid Balance.',
    dependsOn: ['chart', 'skeleton', 'table', 'fluid-balance', 'medkit-utils', 'medkit-theme'],
    demo: FluidBalanceChartDemo,
    demoSource: fluidBalanceChartDemoSource,
    source: fluidBalanceChartSource,
    usage: `import { FluidBalanceChart } from '@/components/fluid-balance-chart'

<FluidBalanceChart
  entries={[
    { at: '2026-12-12T08:00:00Z', kind: 'iv', label: '0.9% NaCl', volumeMl: 500 },
    { at: '2026-12-12T10:00:00Z', kind: 'urine', volumeMl: 300 },
  ]}
  periodStart="2026-12-12T07:00:00Z"
  periodEnd="2026-12-13T07:00:00Z"
  groupBy="none"
/>`,
    props: [
      {
        name: 'entries',
        type: 'FluidEntry[]',
        description: 'The same records as Fluid Balance: at, kind, direction, label, route, volumeMl.',
        required: true,
      },
      {
        name: 'periodStart',
        type: 'DateInput',
        description: 'Entries before it are ignored; the hourly axis starts at its hour.',
      },
      {
        name: 'periodEnd',
        type: 'DateInput',
        description: 'Entries at or after it are ignored; the hourly axis ends there.',
      },
      {
        name: 'timeZone',
        type: 'string',
        description: "IANA zone of the hours and shifts; the viewer's by default.",
      },
      { name: 'locale', type: 'string', description: 'Locale for times and volumes.' },
      {
        name: 'groupBy',
        type: "'none' | 'shift'",
        description: 'One bar position per hour (default) or per shift.',
      },
      {
        name: 'shifts',
        type: 'string[]',
        description: 'Shift boundaries as HH:MM; ["07:00", "19:00"] by default.',
      },
      { name: 'shiftNames', type: 'string[]', description: 'Names of the shifts, in order.' },
      {
        name: 'onAdd',
        type: '(entry: FluidEntry) => void',
        description: 'Shows the add form under the chart; receives the new entry once valid.',
      },
      {
        name: 'onSelect',
        type: '(entry: FluidEntry) => void',
        description: 'Accepted so the designs swap freely; the chart has no entry rows.',
      },
      {
        name: 'showTotalsByKind',
        type: 'boolean',
        description: 'Totals per kind under the chart (default true).',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Fluid balance".' },
      { name: 'actions', type: 'ReactNode', description: 'Buttons at the right of the heading.' },
      { name: 'now', type: 'Date', description: 'Default time of the add form; defaults to now.' },
      { name: 'loading', type: 'boolean', description: 'Busy skeleton.' },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description: 'Shown instead of the plot when nothing is recorded.',
      },
      {
        name: 'variant',
        type: "'default' | 'plain' | 'striped'",
        description:
          'Framed card, no frame, or framed with tinted value bands. Classes are exported as fluidBalanceChartVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Shorter plot, smaller totals.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
