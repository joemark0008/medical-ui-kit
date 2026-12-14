  {
    name: 'patient-search-dialog',
    exportName: 'PatientSearchDialog',
    title: 'Patient Search (dialog)',
    type: 'component',
    category: 'patient',
    designOf: 'patient-search',
    design: 'Dialog',
    description:
      'Command-palette design of the patient lookup: a trigger button in the header naming the selected patient (or "Search patients") with a Ctrl/⌘ K hint opens the shadcn command dialog with the search input focused. The same controlled contract as Patient Search: you own the query and the results, the rows show name, MRN, sex and age and the status word, and recent patients show on an empty query. Enter or a click picks, the dialog closes and focus returns to the trigger.',
    dependsOn: ['button', 'command', 'kbd', 'patient-search', 'medkit-utils'],
    demo: PatientSearchDialogDemo,
    demoSource: patientSearchDialogDemoSource,
    source: patientSearchDialogSource,
    usage: `import { PatientSearchDialog } from '@/components/patient-search-dialog'
import { matchPatients } from '@/lib/medkit'

const [query, setQuery] = useState('')
const results = useSearch(query) // your server search, or matchPatients(directory, query)

<PatientSearchDialog
  query={query}
  onQueryChange={setQuery}
  results={results.data ?? []}
  loading={results.isLoading}
  recent={recentPatients}
  selected={current}
  onSelect={(patient) => openChart(patient)}
  onOpenChange={(open) => !open && setQuery('')}
/>

// a second trigger on the same page: no shortcut
<PatientSearchDialog variant="ghost" dense shortcut={false} results={results} query={q} onQueryChange={setQ} />`,
    props: [
      {
        name: 'results',
        type: 'Patient[]',
        description: 'The matches you computed for the query, rendered as given.',
        required: true,
      },
      {
        name: 'query / defaultQuery / onQueryChange',
        type: 'string / string / (query: string) => void',
        description: 'Controlled or uncontrolled query, as in Patient Search.',
      },
      {
        name: 'onSelect',
        type: '(patient: Patient) => void',
        description: 'Called on Enter or click; the dialog then closes and focus returns to the trigger.',
      },
      {
        name: 'selected',
        type: 'Patient | null',
        description:
          'The patient the trigger names. Omit to show the last one picked here; null shows the label.',
      },
      {
        name: 'open / defaultOpen / onOpenChange',
        type: 'boolean / boolean / (open: boolean) => void',
        description: 'Controlled or uncontrolled dialog state.',
      },
      {
        name: 'shortcut',
        type: 'string | false',
        description:
          'Letter that toggles the dialog with Ctrl (⌘ on a Mac), shown as a hint. Defaults to k; false turns it off.',
      },
      {
        name: 'recent / loading / loadingRows / emptyMessage / minLength / maxResults',
        type: 'Patient[] / boolean / number / ReactNode / number / number',
        description: 'Passed to Patient Search unchanged.',
      },
      {
        name: 'label / placeholder / highlight / now / renderResult',
        type: 'string / string / boolean / DateInput / (patient: Patient) => ReactNode',
        description:
          'Passed to Patient Search; label ("Search patients") is also the trigger text and the dialog title.',
      },
      {
        name: 'variant',
        type: "'default' | 'secondary' | 'ghost'",
        description:
          'Trigger look: outlined field (default), muted fill or ghost. Classes are exported as patientSearchDialogVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller trigger and one-line rows.' },
      {
        name: '...props',
        type: 'ComponentProps<typeof Button>',
        description: 'Forwarded to the trigger button (the root); className is merged.',
      },
    ],
  },
