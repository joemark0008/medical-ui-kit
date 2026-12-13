  {
    name: 'triage-badge-scale',
    exportName: 'TriageBadgeScale',
    title: 'Triage Badge (scale)',
    designOf: 'triage-badge',
    design: 'Scale',
    type: 'component',
    category: 'workflow',
    description:
      'The triage level shown on the whole five-level scale: the current segment filled in its tone with its number, the other levels muted, the word alongside. One image named "Triage level 3 of 5, Urgent" for assistive technology. ESI words by default; any five-level scale by override.',
    dependsOn: ['triage-badge', 'medkit-utils', 'medkit-theme'],
    demo: TriageBadgeScaleDemo,
    demoSource: triageBadgeScaleDemoSource,
    source: triageBadgeScaleSource,
    usage: `import { TriageBadgeScale } from '@/components/triage-badge-scale'

<TriageBadgeScale level={3} />

// a worklist cell under an "Acuity" header
<TriageBadgeScale level={2} dense showLabel={false} />

// a local scale
<TriageBadgeScale
  level={2}
  variant="soft"
  scale={{ name: 'MTS', labels: { 1: 'Immediate', 2: 'Very urgent', 4: 'Standard' } }}
/>`,
    props: [
      {
        name: 'level',
        type: 'TriageLevel (1 | 2 | 3 | 4 | 5)',
        description:
          'The triage level. Words and tone come from triageLevelLabel and triageLevelStatus in medkit-utils.',
        required: true,
      },
      {
        name: 'scale',
        type: 'TriageScale',
        description:
          'Local words per level and a scale name for the tooltip. Missing words fall back to ESI; the name defaults to "ESI".',
      },
      {
        name: 'showLabel',
        type: 'boolean',
        description:
          'Show the word after the scale. When false the accessible name still states it. Default true.',
      },
      {
        name: 'variant',
        type: "'default' | 'soft' | 'outline'",
        description:
          'Joined segments with the current one filled (default), tinted with a coloured rule, or separate outlined steps. Classes are exported as triageBadgeScaleVariants and triageBadgeScaleSegmentVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller segments for table cells.' },
      {
        name: '...props',
        type: "ComponentProps<'span'>",
        description: 'Forwarded to the root span (role img); className is merged.',
      },
    ],
  },
