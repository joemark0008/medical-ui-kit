import { useState } from 'react'
import {
  PatientSearch,
  type PatientSearchVariant,
} from '@registry/medkit/patient-search/patient-search'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { matchPatients, type Patient } from '@/lib/medkit'

const variants: { id: PatientSearchVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'inline', label: 'Inline' },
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
    mrn: 'MRN-00117',
    dateOfBirth: '2025-03-20',
    sex: 'male',
    status: 'active',
  },
  {
    id: 'p05',
    name: 'Juan Dela Cruz',
    mrn: 'MRN-00231',
    dateOfBirth: '1958-07-02',
    sex: 'male',
    status: 'inactive',
  },
  {
    id: 'p06',
    name: 'Marcelo del Pilar',
    mrn: 'MRN-00420',
    dateOfBirth: '1988-08-30',
    sex: 'male',
  },
  {
    id: 'p07',
    name: 'Teodora Alonso',
    mrn: 'MRN-00305',
    dateOfBirth: '1947-11-09',
    sex: 'female',
    status: 'admitted',
  },
  {
    id: 'p08',
    name: 'Melchora Aquino',
    mrn: 'MRN-00512',
    dateOfBirth: '1999-01-06',
    sex: 'female',
    status: 'active',
  },
  {
    id: 'p09',
    name: 'Emilio Jacinto',
    mrn: 'MRN-00639',
    dateOfBirth: '2010-12-15',
    sex: 'male',
    status: 'active',
  },
  {
    id: 'p10',
    name: 'Leona Florentino',
    mrn: 'MRN-00744',
    dateOfBirth: '1982-04-19',
    sex: 'female',
    status: 'active',
  },
  {
    id: 'p11',
    name: 'Apolinario Mabini',
    mrn: 'MRN-00861',
    dateOfBirth: '1970-07-23',
    sex: 'male',
    status: 'deceased',
  },
  {
    id: 'p12',
    name: 'Trinidad Tecson',
    mrn: 'MRN-00903',
    dateOfBirth: '2001-11-18',
    sex: 'female',
    status: 'active',
  },
]

const recent = directory.filter((p) => ['p02', 'p07', 'p01'].includes(p.id!))

export function PatientSearchDemo() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Patient | undefined>()
  const [variant, setVariant] = useState<PatientSearchVariant>('default')
  const [dense, setDense] = useState(false)
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const [dialogQuery, setDialogQuery] = useState('')

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Search look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as PatientSearchVariant)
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
        <Dialog
          open={open}
          onOpenChange={(next) => {
            setOpen(next)
            if (!next) setDialogQuery('')
          }}
        >
          <DialogTrigger asChild>
            <Button size="sm" variant="outline">
              Open in dialog
            </Button>
          </DialogTrigger>
          <DialogContent className="p-0 sm:max-w-md">
            <DialogHeader className="sr-only">
              <DialogTitle>Switch patient</DialogTitle>
              <DialogDescription>Search by name or MRN and pick a patient.</DialogDescription>
            </DialogHeader>
            <PatientSearch
              variant="plain"
              dense={dense}
              query={dialogQuery}
              onQueryChange={setDialogQuery}
              results={matchPatients(directory, dialogQuery)}
              recent={recent}
              onSelect={(patient) => {
                setSelected(patient)
                setOpen(false)
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      <div className="max-w-md">
        <PatientSearch
          variant={variant}
          dense={dense}
          loading={loading}
          query={query}
          onQueryChange={setQuery}
          results={matchPatients(directory, query)}
          recent={recent}
          onSelect={setSelected}
        />
      </div>

      <p className="text-muted-foreground text-sm">
        Selected: {selected ? `${selected.name} (${selected.mrn})` : 'none'}
      </p>
    </div>
  )
}
