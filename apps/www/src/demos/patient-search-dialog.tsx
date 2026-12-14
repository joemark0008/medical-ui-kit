import { useState } from 'react'
import {
  PatientSearchDialog,
  type PatientSearchDialogVariant,
} from '@registry/medkit/patient-search-dialog/patient-search-dialog'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { matchPatients, type Patient } from '@/lib/medkit'

const variants: { id: PatientSearchDialogVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'secondary', label: 'Secondary' },
  { id: 'ghost', label: 'Ghost' },
]

// A fictional directory.
const directory: Patient[] = [
  {
    id: 'p01',
    name: 'Maria Clara Santos',
    mrn: 'MRN-00042',
    dateOfBirth: '1990-04-12',
    sex: 'female',
    status: 'active',
  },
  {
    id: 'p02',
    name: 'Andres Bonifacio',
    mrn: 'MRN-00007',
    dateOfBirth: '1975-11-30',
    sex: 'male',
    status: 'admitted',
  },
  {
    id: 'p03',
    name: 'Gabriela Silang',
    mrn: 'MRN-00088',
    dateOfBirth: '1963-03-19',
    sex: 'female',
    status: 'active',
  },
  {
    id: 'p04',
    name: 'Juan Dela Cruz',
    mrn: 'MRN-00231',
    dateOfBirth: '1958-07-02',
    sex: 'male',
    status: 'inactive',
  },
  {
    id: 'p05',
    name: 'Teodora Alonso',
    mrn: 'MRN-00305',
    dateOfBirth: '1947-11-09',
    sex: 'female',
    status: 'admitted',
  },
  {
    id: 'p06',
    name: 'Apolinario Mabini',
    mrn: 'MRN-00861',
    dateOfBirth: '1970-07-23',
    sex: 'male',
    status: 'deceased',
  },
]

const recent = directory.filter((p) => ['p02', 'p05'].includes(p.id!))

export function PatientSearchDialogDemo() {
  const [variant, setVariant] = useState<PatientSearchDialogVariant>('default')
  const [dense, setDense] = useState(false)
  const [loading, setLoading] = useState(false)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Patient | null>(null)
  const [narrowQuery, setNarrowQuery] = useState('')

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Trigger look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as PatientSearchDialogVariant)
          }}
        >
          {variants.map((v) => (
            <ToggleGroupItem key={v.id} value={v.id}>
              {v.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Toggle size="sm" variant="outline" pressed={dense} onPressedChange={setDense}>
          Dense
        </Toggle>
        <Toggle size="sm" variant="outline" pressed={loading} onPressedChange={setLoading}>
          Simulate loading
        </Toggle>
      </div>

      {/* The page's one Ctrl/⌘ K palette. */}
      <PatientSearchDialog
        variant={variant}
        dense={dense}
        loading={loading}
        query={query}
        onQueryChange={setQuery}
        results={matchPatients(directory, query)}
        recent={recent}
        selected={selected}
        onSelect={setSelected}
        onOpenChange={(open) => {
          if (!open) setQuery('')
        }}
      />
      <p className="text-muted-foreground text-sm">
        {selected ? `Chart open for ${selected.name} (${selected.mrn}).` : 'No patient selected.'}
      </p>

      {/* A narrow sidebar slot: a second trigger, so its shortcut is off. */}
      <div className="max-w-sm rounded-xl border p-2">
        <PatientSearchDialog
          variant="ghost"
          dense
          shortcut={false}
          query={narrowQuery}
          onQueryChange={setNarrowQuery}
          results={matchPatients(directory, narrowQuery)}
          onOpenChange={(open) => {
            if (!open) setNarrowQuery('')
          }}
        />
      </div>
    </div>
  )
}
