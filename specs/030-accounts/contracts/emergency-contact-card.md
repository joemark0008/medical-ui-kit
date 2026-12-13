# emergency-contact-card

## registry.json entry

```json
{
  "name": "emergency-contact-card",
  "type": "registry:component",
  "title": "Emergency Contact Card",
  "description": "The patient's emergency contacts on a card: primary first and marked \"Call first\" in words, relationship, phone and alternate phone as call links, email, address, language and note; a count in the header, \"No emergency contacts on file\" when empty, loading rows, an actions slot and selectable names; EmergencyContactItem renders one contact standalone; default/plain/outline looks, dense one-line rows.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "badge",
    "card",
    "skeleton",
    "@medkit/medkit-utils",
    "@medkit/medkit-theme"
  ],
  "files": [
    {
      "path": "registry/medkit/emergency-contact-card/emergency-contact-card.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["patient"]
}
```

## src/docs/registry.tsx

```tsx
import { EmergencyContactCardDemo } from '@/demos/emergency-contact-card'
import emergencyContactCardDemoSource from '@/demos/emergency-contact-card.tsx?raw'
import emergencyContactCardSource from '@registry/medkit/emergency-contact-card/emergency-contact-card.tsx?raw'

  {
    name: 'emergency-contact-card',
    exportName: 'EmergencyContactCard',
    title: 'Emergency Contact Card',
    type: 'component',
    category: 'patient',
    description:
      'The patient\'s emergency contacts: primary first and marked in words, relationship, phones as call links, email, address, language and note. Empty and loading states, an actions slot and selectable names.',
    dependsOn: ['badge', 'card', 'skeleton', 'medkit-utils', 'medkit-theme'],
    demo: EmergencyContactCardDemo,
    demoSource: emergencyContactCardDemoSource,
    source: emergencyContactCardSource,
    usage: `import { EmergencyContactCard } from '@/components/emergency-contact-card'

<EmergencyContactCard
  contacts={[
    { name: 'Jose Santos', relationship: 'Spouse', phone: '+63 900 111 1111', primary: true },
    { name: 'Ana Reyes', relationship: 'Sister', phone: '+63 900 222 2222' },
  ]}
  actions={<Button variant="outline" size="sm">Edit</Button>}
/>`,
    props: [
      { name: 'contacts', type: 'EmergencyContact[]', description: 'The contacts, from medkit-utils.', required: true },
      { name: 'sort', type: '\'primary\' | \'none\'', description: 'primary (default): the primary contact first. none: the order given.' },
      { name: 'onSelect', type: '(contact: EmergencyContact) => void', description: 'Makes each name a button that reports the contact.' },
      { name: 'title', type: 'ReactNode', description: 'Card title; defaults to "Emergency contacts".' },
      { name: 'actions', type: 'ReactNode', description: 'Rendered in the card header.' },
      { name: 'loading', type: 'boolean', description: 'Shows skeleton rows instead of the contacts.' },
      { name: 'loadingRows', type: 'number', description: 'Skeleton rows while loading.' },
      { name: 'variant', type: '\'default\' | \'plain\' | \'outline\'', description: 'Look, from emergencyContactCardVariants.' },
      { name: 'dense', type: 'boolean', description: 'One line per contact: name, relationship and the first phone.' },
      { name: '...props', type: 'ComponentProps<typeof Card>', description: 'Forwarded to the card.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/emergency-contact-card/emergency-contact-card'
```
