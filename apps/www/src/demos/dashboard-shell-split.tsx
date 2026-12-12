import { useState } from 'react'
import { AllergyList } from '@registry/medkit/allergy-list/allergy-list'
import { AppSidebarRail } from '@registry/medkit/app-sidebar-rail/app-sidebar-rail'
import {
  DashboardShellSplit,
  type DashboardShellSplitVariant,
} from '@registry/medkit/dashboard-shell-split/dashboard-shell-split'
import { PatientBanner } from '@registry/medkit/patient-banner/patient-banner'
import { PatientCard, type PatientCardPatient } from '@registry/medkit/patient-card/patient-card'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { brand, navGroups, user, userMenu } from './shell-data'

const variants: { id: DashboardShellSplitVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'inset', label: 'Inset' },
  { id: 'contained', label: 'Contained' },
]

// Fictional patients.
const patients: PatientCardPatient[] = [
  {
    id: 'p1',
    name: 'Maria Clara Santos',
    mrn: 'MRN-00042',
    dateOfBirth: '1990-04-12',
    sex: 'female',
    allergies: ['Penicillin', 'Latex'],
    codeStatus: 'dnr',
    precautions: ['airborne'],
  },
  {
    id: 'p2',
    name: 'Andres Bonifacio',
    mrn: 'MRN-00007',
    dateOfBirth: '1975-11-30',
    sex: 'male',
    allergies: [],
    codeStatus: 'full',
  },
  {
    id: 'p3',
    name: 'Gabriela Silang',
    mrn: 'MRN-00088',
    dateOfBirth: '1963-03-19',
    sex: 'female',
    allergies: ['Sulfonamides'],
    precautions: ['contact'],
  },
  { id: 'p4', name: 'Emilio Aguinaldo', mrn: 'MRN-00101', dateOfBirth: '2008-07-22', sex: 'male' },
]

export function DashboardShellSplitDemo() {
  const [variant, setVariant] = useState<DashboardShellSplitVariant>('default')
  const [dense, setDense] = useState(false)
  const [selectedId, setSelectedId] = useState<string | undefined>('p1')
  const selected = patients.find((p) => p.id === selectedId)

  return (
    <DashboardShellSplit
      variant={variant}
      dense={dense}
      sidebar={
        <AppSidebarRail
          brand={brand}
          groups={navGroups}
          user={user}
          userMenu={userMenu}
          activeId="patients"
          onNavigate={(_, event) => event.preventDefault()}
        />
      }
      crumbs={[{ label: 'Ward 3', href: '#' }, { label: 'Worklist' }]}
      actions={
        <>
          <ToggleGroup
            type="single"
            size="sm"
            variant="outline"
            spacing={0}
            aria-label="Shell look"
            value={variant}
            onValueChange={(value) => {
              if (value) setVariant(value as DashboardShellSplitVariant)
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
        </>
      }
      listTitle="Patients on the ward"
      listActions={
        <Button size="sm" variant="ghost">
          Filter
        </Button>
      }
      list={
        <ul className="divide-y">
          {patients.map((patient) => (
            <li key={patient.id}>
              <PatientCard
                patient={patient}
                variant="plain"
                dense
                className={patient.id === selectedId ? 'bg-muted/60 rounded-none' : 'rounded-none'}
                aria-current={patient.id === selectedId ? 'true' : undefined}
                onSelect={(p) => setSelectedId(p.id)}
              />
            </li>
          ))}
        </ul>
      }
    >
      {selected ? (
        <>
          <PatientBanner patient={selected} />
          <AllergyList
            allergies={(selected.allergies ?? []).map((allergen) => ({
              allergen,
              category: 'drug',
            }))}
            status={selected.allergies ? (selected.allergies.length ? 'known' : 'none') : 'unknown'}
            dense={dense}
          />
        </>
      ) : undefined}
    </DashboardShellSplit>
  )
}
