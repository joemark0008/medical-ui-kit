import { useState } from 'react'
import { AppSidebar } from '@registry/medkit/app-sidebar/app-sidebar'
import {
  DashboardShell,
  type DashboardShellVariant,
} from '@registry/medkit/dashboard-shell/dashboard-shell'
import {
  PatientTable,
  type PatientTablePatient,
} from '@registry/medkit/patient-table/patient-table'
import { StatCard } from '@registry/medkit/stat-card/stat-card'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { brand, navGroups, user, userMenu, wardStats } from './shell-data'

const variants: { id: DashboardShellVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'inset', label: 'Inset' },
  { id: 'contained', label: 'Contained' },
]

// Fictional patients.
const patients: PatientTablePatient[] = [
  {
    id: 'p1',
    name: 'Maria Clara Santos',
    mrn: 'MRN-00042',
    dateOfBirth: '1990-04-12',
    sex: 'female',
    allergies: ['Penicillin', 'Latex'],
    lastVisit: '2026-11-30',
    status: 'admitted',
  },
  {
    id: 'p2',
    name: 'Andres Bonifacio',
    mrn: 'MRN-00007',
    dateOfBirth: '1975-11-30',
    sex: 'male',
    allergies: [],
    lastVisit: '2026-12-10',
    status: 'admitted',
  },
  {
    id: 'p3',
    name: 'Gabriela Silang',
    mrn: 'MRN-00088',
    dateOfBirth: '1963-03-19',
    sex: 'female',
    allergies: ['Sulfonamides'],
    lastVisit: '2026-12-01',
    status: 'active',
  },
]

export function DashboardShellDemo() {
  const [variant, setVariant] = useState<DashboardShellVariant>('default')
  const [dense, setDense] = useState(false)
  const [activeId, setActiveId] = useState('patients')

  return (
    <DashboardShell
      variant={variant}
      dense={dense}
      sidebar={
        <AppSidebar
          brand={brand}
          groups={navGroups}
          user={user}
          userMenu={userMenu}
          activeId={activeId}
          variant={variant === 'inset' ? 'inset' : 'default'}
          dense={dense}
          onNavigate={(item, event) => {
            event.preventDefault()
            if (!item.items) setActiveId(item.id)
          }}
        />
      }
      crumbs={[{ label: 'Ward 3', href: '#' }, { label: 'Today' }]}
      title="Ward dashboard"
      actions={
        <Button size="sm" variant="outline">
          New patient
        </Button>
      }
    >
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Shell look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as DashboardShellVariant)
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
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {wardStats.map((stat) => (
          <StatCard key={stat.id} stat={stat} dense={dense} />
        ))}
      </div>
      <PatientTable
        patients={patients}
        sortable={false}
        dense={dense}
        caption="Admitted today (fictional data)"
      />
    </DashboardShell>
  )
}
