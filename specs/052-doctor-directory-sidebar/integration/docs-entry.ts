  {
    name: 'doctor-directory-sidebar',
    exportName: 'DoctorDirectorySidebar',
    title: 'Doctor Directory (sidebar)',
    designOf: 'doctor-directory',
    design: 'Sidebar',
    type: 'component',
    category: 'site',
    description:
      'The doctor directory as a results page: search and filters stacked in a left column (above on narrow containers), a live count and the matches as Doctor Card rows, with Clear filters and "Show more" paging. Same props and filtering as Doctor Directory.',
    dependsOn: [
      'button',
      'checkbox',
      'input',
      'label',
      'select',
      'doctor-directory',
      'doctor-card-row',
      'medkit-utils',
    ],
    demo: DoctorDirectorySidebarDemo,
    demoSource: doctorDirectorySidebarDemoSource,
    source: doctorDirectorySidebarSource,
    usage: `import { DoctorDirectorySidebar } from '@/components/doctor-directory-sidebar'

<DoctorDirectorySidebar
  practitioners={doctors}
  locations={locations}
  intro="Search by name, specialty or language, or narrow the list by site."
  pageSize={6}
/>

// the same filtering in your own layout
import { useDoctorDirectory } from '@/components/doctor-directory'
const directory = useDoctorDirectory({ practitioners: doctors, locations })`,
    props: [
      {
        name: 'practitioners',
        type: 'Practitioner[]',
        description: 'The directory; the same records as Doctor Directory.',
        required: true,
      },
      {
        name: 'locations',
        type: 'Location[]',
        description: 'Sites for the Location filter and the row facts.',
      },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Find a doctor".' },
      {
        name: 'headingLevel',
        type: '2 | 3',
        description: 'Element of the heading; rows use the next level.',
      },
      { name: 'intro', type: 'ReactNode', description: 'One or two sentences under the heading.' },
      {
        name: 'filters',
        type: "('specialty' | 'location' | 'language' | 'gender' | 'accepting')[]",
        description:
          'Which filters to offer in the sidebar, in this order. All by default; facets with no values are left out.',
      },
      { name: 'query', type: 'string', description: 'Controlled search text (with onQueryChange).' },
      {
        name: 'onQueryChange',
        type: '(query: string) => void',
        description: 'Called as the search text changes.',
      },
      {
        name: 'initialFilters',
        type: 'MatchPractitionersOptions',
        description:
          'Filters in force at first render (specialty, locationId, language, gender, acceptingNewPatients).',
      },
      { name: 'onSelect', type: '(practitioner) => void', description: 'Makes each row a button.' },
      {
        name: 'pageSize',
        type: 'number',
        description: 'Rows before "Show N more"; omit to show all.',
      },
      {
        name: 'columns / layout',
        type: '1 | 2 | 3 / DoctorCardLayout',
        description: 'Accepted so the designs swap freely; results are always one row each.',
      },
      {
        name: 'variant',
        type: "'default' | 'muted' | 'plain'",
        description:
          'Framed filter panel and rows (default), muted band, or a rule and outlined rows. Classes are exported as doctorDirectorySidebarVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Tighter spacing; rows go dense too.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
