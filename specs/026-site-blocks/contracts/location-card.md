# location-card

Note: imports `OpeningHoursStatus` from `@/components/opening-hours`; the docs app shim `src/components/opening-hours.ts` was added (same pattern as `dashboard-shell.ts`).

## registry.json entry

```json
{
  "name": "location-card",
  "type": "registry:component",
  "title": "Location Card",
  "description": "One site of the organisation: name with the main-location word, address, directions link, phone, fax and email links, today's hours with the open state, parking, transport and accessibility notes, services as badges and an optional map embed; clickable with an actions slot; LocationList renders every site with the main one first; default/plain/outline looks, dense, horizontal layout, loading.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "badge",
    "skeleton",
    "@medkit/opening-hours",
    "@medkit/medkit-utils",
    "@medkit/medkit-theme"
  ],
  "files": [
    { "path": "registry/medkit/location-card/location-card.tsx", "type": "registry:component" }
  ],
  "categories": ["site"]
}
```

## src/docs/registry.tsx

```tsx
import { LocationCardDemo } from '@/demos/location-card'
import locationCardDemoSource from '@/demos/location-card.tsx?raw'
import locationCardSource from '@registry/medkit/location-card/location-card.tsx?raw'

  {
    name: 'location-card',
    exportName: 'LocationCard',
    title: 'Location Card',
    type: 'component',
    category: 'site',
    description:
      "One site of the organisation: address, directions, phone, fax and email, today's hours with the open state, parking, transport and accessibility notes, services, and a map embed when the record has one. LocationList renders every site with the main one first.",
    dependsOn: ['badge', 'skeleton', 'opening-hours', 'medkit-utils', 'medkit-theme'],
    demo: LocationCardDemo,
    demoSource: locationCardDemoSource,
    source: locationCardSource,
    usage: `import { LocationCard, LocationList } from '@/components/location-card'

<LocationCard
  location={{
    id: 'main',
    name: 'Rizal Avenue Clinic',
    primary: true,
    address: { line1: '12 Rizal Ave', city: 'Quezon City', postalCode: '1100' },
    phone: '+63 900 000 0100',
    mapUrl: 'https://maps.example.org/rizal',
    hours: { timeZone: 'Asia/Manila', regular: [{ day: 1, ranges: [{ open: '08:00', close: '17:00' }] }] },
    parking: 'Free parking behind the building',
    services: ['Family medicine', 'Laboratory'],
  }}
/>

// every site, main one first
<LocationList locations={locations} onSelect={(l) => navigate(l.id)} />`,
    props: [
      {
        name: 'location',
        type: 'Location',
        description:
          'id, name, address, phone, fax, email, mapUrl, mapEmbedUrl, hours, parking, transit, accessibility, services, primary.',
        required: true,
      },
      { name: 'now', type: 'Date', description: "Reference time for today's hours; defaults to now." },
      { name: 'showHours', type: 'boolean', description: "Today's hours and the open state (default true)." },
      { name: 'showMap', type: 'boolean', description: 'Embed the map when mapEmbedUrl is given (default true).' },
      { name: 'layout', type: "'vertical' | 'horizontal'", description: 'Map below or beside the details.' },
      { name: 'actions', type: 'ReactNode', description: 'Rendered after the name; clicks inside do not select.' },
      { name: 'onSelect', type: '(location) => void', description: 'Makes the card a button (click, Enter, Space).' },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the location.' },
      { name: 'locale', type: 'string', description: 'Locale for times.' },
      { name: 'variant', type: "'default' | 'plain' | 'outline'", description: 'Look, from locationCardVariants.' },
      { name: 'dense', type: 'boolean', description: 'Inline address, no notes, fax or services.' },
      { name: '...props', type: "ComponentProps<'section'>", description: 'Forwarded to the root section.' },
      {
        name: 'LocationList',
        type: '{ locations, emptyMessage, ...card props }',
        description: 'A list of cards sorted with the main location first; "No locations listed" when empty.',
      },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/location-card/location-card'
```
