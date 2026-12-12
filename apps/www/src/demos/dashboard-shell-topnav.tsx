import { useState } from 'react'
import {
  DashboardShellTopnav,
  type DashboardShellTopnavVariant,
} from '@registry/medkit/dashboard-shell-topnav/dashboard-shell-topnav'
import { PatientCard, type PatientCardPatient } from '@registry/medkit/patient-card/patient-card'
import { StatCard } from '@registry/medkit/stat-card/stat-card'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { brand, topnavItems, user, userMenu, wardStats } from './shell-data'

const variants: { id: DashboardShellTopnavVariant; label: string }[] = [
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
    alerts: ['Falls risk'],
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
]

export function DashboardShellTopnavDemo() {
  const [variant, setVariant] = useState<DashboardShellTopnavVariant>('default')
  const [dense, setDense] = useState(false)
  const [activeId, setActiveId] = useState('patients')

  return (
    <DashboardShellTopnav
      variant={variant}
      dense={dense}
      brand={brand}
      items={topnavItems}
      user={user}
      userMenu={userMenu}
      activeId={activeId}
      onNavigate={(item, event) => {
        event.preventDefault()
        setActiveId(item.id)
      }}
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
            if (value) setVariant(value as DashboardShellTopnavVariant)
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
      <div className="grid gap-3 md:grid-cols-2">
        {patients.map((patient) => (
          <PatientCard key={patient.id} patient={patient} dense={dense} />
        ))}
      </div>
    </DashboardShellTopnav>
  )
}
