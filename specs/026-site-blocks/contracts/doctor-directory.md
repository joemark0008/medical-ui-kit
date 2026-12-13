# doctor-directory

## registry.json entry

```json
{
  "name": "doctor-directory",
  "type": "registry:component",
  "title": "Doctor Directory",
  "description": "A searchable, filterable list of practitioners on doctor-card for a clinic website: a search box over name, title, specialties and languages, Specialty, Location, Language and Gender selects with an Any option, an Accepting new patients checkbox, a live count (\"12 doctors\", \"No doctors match\"), Clear filters, paging with \"Show N more\", cards as buttons when onSelect is given; default/muted/plain looks and dense.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "button",
    "checkbox",
    "input",
    "label",
    "select",
    "@medkit/doctor-card",
    "@medkit/medkit-utils"
  ],
  "files": [
    {
      "path": "registry/medkit/doctor-directory/doctor-directory.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["site"]
}
```

## src/docs/registry.tsx

```tsx
import { DoctorDirectoryDemo } from '@/demos/doctor-directory'
import doctorDirectoryDemoSource from '@/demos/doctor-directory.tsx?raw'
import doctorDirectorySource from '@registry/medkit/doctor-directory/doctor-directory.tsx?raw'

  {
    name: 'doctor-directory',
    exportName: 'DoctorDirectory',
    title: 'Doctor Directory',
    type: 'component',
    category: 'site',
    description:
      'Searchable, filterable list of practitioners on Doctor Card: search text, specialty, location, language, gender and "Accepting new patients" filters, a live count, Clear filters and "Show more" paging.',
    dependsOn: ['button', 'checkbox', 'input', 'label', 'select', 'doctor-card', 'medkit-utils'],
    demo: DoctorDirectoryDemo,
    demoSource: doctorDirectoryDemoSource,
    source: doctorDirectorySource,
    usage: `import { DoctorDirectory } from '@/components/doctor-directory'

<DoctorDirectory
  practitioners={doctors}
  locations={locations}
  intro="Search by name, specialty or language, or narrow the list by site."
  pageSize={6}
/>

// only some filters, some in force at first
<DoctorDirectory
  practitioners={doctors}
  filters={['specialty', 'accepting']}
  initialFilters={{ acceptingNewPatients: true }}
  onSelect={(doctor) => navigate(\`/doctors/\${doctor.id}\`)}
/>`,
    props: [
      { name: 'practitioners', type: 'Practitioner[]', description: 'The directory.', required: true },
      { name: 'locations', type: 'Location[]', description: 'Sites for the Location filter and the card facts.' },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Find a doctor".' },
      { name: 'headingLevel', type: '2 | 3', description: 'Element of the heading; cards use the next level.' },
      { name: 'intro', type: 'ReactNode', description: 'One or two sentences under the heading.' },
      {
        name: 'filters',
        type: "('specialty' | 'location' | 'language' | 'gender' | 'accepting')[]",
        description: 'Which filters to offer, in this order. All by default; facets with no values are left out.',
      },
      { name: 'query', type: 'string', description: 'Controlled search text (with onQueryChange).' },
      { name: 'onQueryChange', type: '(query: string) => void', description: 'Called as the search text changes.' },
      { name: 'initialFilters', type: 'MatchPractitionersOptions', description: 'Filters in force at first render (specialty, locationId, language, gender, acceptingNewPatients).' },
      { name: 'onSelect', type: '(practitioner) => void', description: 'Makes each card a button.' },
      { name: 'columns', type: '1 | 2 | 3', description: 'Card columns on wide screens; 2 by default.' },
      { name: 'layout', type: "'vertical' | 'horizontal'", description: 'Card layout.' },
      { name: 'pageSize', type: 'number', description: 'Cards before "Show N more"; omit to show all.' },
      { name: 'variant', type: "'default' | 'muted' | 'plain'", description: 'Look, from doctorDirectoryVariants; cards follow.' },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing; cards go dense too.' },
      { name: '...props', type: "ComponentProps<'section'>", description: 'Forwarded to the root section.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/doctor-directory/doctor-directory'
```
