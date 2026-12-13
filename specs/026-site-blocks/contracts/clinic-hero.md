# clinic-hero

## registry.json entry

```json
{
  "name": "clinic-hero",
  "type": "registry:component",
  "title": "Clinic Hero",
  "description": "The landing section of a clinic site: eyebrow, headline (h1, or h2 with headingLevel), supporting copy, primary and secondary call-to-action links, facts as a description list, an image or any media, a trust line of accreditations as logos or names, start or centre alignment; default/muted/plain looks and dense.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": ["button", "@medkit/medkit-utils"],
  "files": [
    { "path": "registry/medkit/clinic-hero/clinic-hero.tsx", "type": "registry:component" }
  ],
  "categories": ["site"]
}
```

## DocsItem

```tsx
import { ClinicHeroDemo } from '@/demos/clinic-hero'
import clinicHeroDemoSource from '@/demos/clinic-hero.tsx?raw'
import clinicHeroSource from '@registry/medkit/clinic-hero/clinic-hero.tsx?raw'

  {
    name: 'clinic-hero',
    exportName: 'ClinicHero',
    title: 'Clinic Hero',
    type: 'component',
    category: 'site',
    description:
      'The landing section of a clinic site: eyebrow, headline as the page h1, supporting copy, primary and secondary call-to-action links, a few facts, an image or any media, and a trust line of accreditations. The copy is yours; the block makes no claim of its own.',
    dependsOn: ['button', 'medkit-utils'],
    demo: ClinicHeroDemo,
    demoSource: clinicHeroDemoSource,
    source: clinicHeroSource,
    usage: `import { ClinicHero } from '@/components/clinic-hero'

<ClinicHero
  eyebrow="Family medicine in Quezon City"
  headline="Care for every family, close to home"
  copy="Same-week appointments, extended hours and doctors who take time to listen."
  primaryAction={{ label: 'Book an appointment', href: '/book', icon: CalendarCheck }}
  secondaryAction={{ label: 'See our services', href: '/services' }}
  facts={[{ label: 'Open today', value: '08:00–17:00' }]}
  accreditations={[{ label: 'DOH licensed' }, { label: 'PhilHealth accredited', logoUrl: '/philhealth.svg' }]}
  image={{ src: '/lobby.jpg', alt: 'The clinic lobby' }}
/>`,
    props: [
      { name: 'headline', type: 'string', description: 'The heading; labels the section.', required: true },
      { name: 'headingLevel', type: '1 | 2', description: 'Heading level of the headline. Default 1.' },
      { name: 'eyebrow', type: 'string', description: 'Short line above the headline.' },
      { name: 'copy', type: 'string', description: 'Supporting paragraph.' },
      {
        name: 'primaryAction',
        type: '{ label, href, icon? }',
        description: 'Link styled as the primary button.',
      },
      {
        name: 'secondaryAction',
        type: '{ label, href, icon? }',
        description: 'Link styled as the outline button.',
      },
      { name: 'facts', type: '{ label, value }[]', description: 'Short facts as a description list.' },
      {
        name: 'accreditations',
        type: 'Accreditation[]',
        description: 'Trust line: label, href, logoUrl; logos when given, names otherwise.',
      },
      { name: 'image', type: '{ src, alt }', description: 'Image beside the text.' },
      { name: 'media', type: 'ReactNode', description: 'Anything in place of image.' },
      { name: 'align', type: "'start' | 'center'", description: 'Text alignment; centre is for heroes without media.' },
      { name: 'variant', type: "'default' | 'muted' | 'plain'", description: 'Look, from clinicHeroVariants.' },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing and a smaller headline.' },
      { name: '...props', type: "ComponentProps<'section'>", description: 'Forwarded to the root section.' },
    ],
  },
```

## npm export

```ts
export * from '@registry/medkit/clinic-hero/clinic-hero'
```
