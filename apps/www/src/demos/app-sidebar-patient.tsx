import { useState } from 'react'
import {
  AppSidebarPatient,
  type AppSidebarPatientVariant,
} from '@registry/medkit/app-sidebar-patient/app-sidebar-patient'
import type { Patient } from '@registry/medkit/lib/medkit'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { chartSections, user, userMenu } from './shell-data'

const variants: { id: AppSidebarPatientVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'floating', label: 'Floating' },
  { id: 'inset', label: 'Inset' },
]

// Fictional patient.
const maria: Patient = {
  id: 'p1',
  name: 'Maria Clara Santos',
  mrn: 'MRN-00042',
  dateOfBirth: '1990-04-12',
  sex: 'female',
  allergies: ['Penicillin', 'Latex'],
}

export function AppSidebarPatientDemo() {
  const [variant, setVariant] = useState<AppSidebarPatientVariant>('default')
  const [dense, setDense] = useState(false)
  const [activeId, setActiveId] = useState('summary')
  const [message, setMessage] = useState<string>()
  const active = chartSections.find((s) => s.id === activeId)

  return (
    <SidebarProvider className={variant === 'inset' ? 'bg-sidebar' : undefined}>
      <AppSidebarPatient
        patient={maria}
        sections={chartSections}
        activeId={activeId}
        user={user}
        userMenu={userMenu}
        variant={variant}
        dense={dense}
        onBack={() => setMessage('Back to the patient list')}
        onNavigate={(item, event) => {
          event.preventDefault()
          setActiveId(item.id)
        }}
      />
      <SidebarInset>
        <header className="flex h-14 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <ToggleGroup
            type="single"
            size="sm"
            variant="outline"
            spacing={0}
            aria-label="Sidebar look"
            value={variant}
            onValueChange={(value) => {
              if (value) setVariant(value as AppSidebarPatientVariant)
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
        </header>
        <div className="flex flex-1 flex-col gap-4 p-6">
          <h1 className="text-lg font-semibold">{active?.label ?? 'Chart'}</h1>
          <p className="text-muted-foreground text-sm">{message ?? 'Chart section goes here.'}</p>
          <div className="bg-muted/50 min-h-40 flex-1 rounded-xl" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
