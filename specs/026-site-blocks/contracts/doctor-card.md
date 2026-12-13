# doctor-card

## registry.json entry

```json
{
  "name": "doctor-card",
  "type": "registry:component",
  "title": "Doctor Card",
  "description": "One practitioner on a public site: photo or initials, name with credentials, title, specialties as badges, languages, the sites they see patients at, \"Accepting new patients\" or \"Not accepting new patients\" and \"Telehealth available\" in words with an icon, a clamped bio, Book and View profile links or an actions slot; vertical or horizontal layout, clickable as a whole, default/plain/outline looks, dense and loading.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "avatar",
    "badge",
    "button",
    "skeleton",
    "@medkit/medkit-utils",
    "@medkit/medkit-theme"
  ],
  "files": [
    { "path": "registry/medkit/doctor-card/doctor-card.tsx", "type": "registry:component" }
  ],
  "categories": ["site"]
}
```

Docs app also needs `apps/www/src/components/doctor-card.ts` (created: re-exports the registry item, like `dashboard-shell.ts`).

## src/docs/registry.tsx

```tsx
import { DoctorCardDemo } from '@/demos/doctor-card'
import doctorCardDemoSource from '@/demos/doctor-card.tsx?raw'
import doctorCardSource from '@registry/medkit/doctor-card/doctor-card.tsx?raw'

  {
    name: 'doctor-card',
    exportName: 'DoctorCard',
    title: 'Doctor Card',
    type: 'component',
    category: 'site',
    description:
      'One practitioner for a clinic website: photo or initials, name with credentials, title, specialties, languages, sites, "Accepting new patients" and telehealth in words, a short bio and Book / View profile links. Vertical or horizontal; clickable as a whole with an actions slot.',
    dependsOn: ['avatar', 'badge', 'button', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: DoctorCardDemo,
    demoSource: doctorCardDemoSource,
    source: doctorCardSource,
    usage: `import { DoctorCard } from '@/components/doctor-card'

<DoctorCard
  practitioner={{
    id: 'd1',
    name: 'Dr. Ana Reyes',
    credentials: 'MD, FPCP',
    title: 'Consultant cardiologist',
    specialties: ['Cardiology'],
    languages: ['English', 'Filipino'],
    locationIds: ['main'],
    acceptingNewPatients: true,
    telehealth: true,
    bookHref: '/book/d1',
    profileHref: '/doctors/d1',
  }}
  locations={[{ id: 'main', name: 'Main clinic', address: { line1: '12 Rizal Ave', city: 'Quezon City' } }]}
/>`,
    props: [
      {
        name: 'practitioner',
        type: 'Practitioner',
        description:
          'id, name, credentials, title, specialties, languages, gender, locationIds, acceptingNewPatients, telehealth, photoUrl, bio, profileHref, bookHref.',
        required: true,
      },
      { name: 'locations', type: 'Location[]', description: 'Resolves locationIds to names; unknown ids are shown as given.' },
      { name: 'headingLevel', type: '2 | 3 | 4', description: 'Element of the name heading; 3 by default.' },
      { name: 'layout', type: "'vertical' | 'horizontal'", description: 'Avatar above the text, or beside it.' },
      { name: 'onSelect', type: '(practitioner) => void', description: 'Makes the whole card a button (click, Enter, Space); links inside still work.' },
      { name: 'actions', type: 'ReactNode', description: 'Replaces the default Book and View profile links.' },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the practitioner.' },
      { name: 'variant', type: "'default' | 'plain' | 'outline'", description: 'Look, from doctorCardVariants.' },
      { name: 'dense', type: 'boolean', description: 'Smaller avatar, tighter spacing, no bio.' },
      { name: '...props', type: "ComponentProps<'article'>", description: 'Forwarded to the root article.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/doctor-card/doctor-card'
```
