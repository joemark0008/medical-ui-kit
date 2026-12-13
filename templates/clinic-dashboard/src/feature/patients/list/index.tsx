import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { AppLayout } from '@/layout/AppLayout'
import { PatientSearch } from '@/components/patient-search'
import { PatientTable } from '@/components/patient-table'
import { Button } from '@/components/ui/button'
import { useAsync } from '@/hooks/useAsync'
import { listPatients } from '@/feature/patients/operations'

export function PatientsPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const all = useAsync(() => listPatients(), 'patients')
  const results = useAsync(() => listPatients({ query }), `search:${query}`)

  return (
    <AppLayout
      title="Patients"
      crumbs={[{ label: 'Patients' }]}
      actions={
        <Button size="sm" onClick={() => navigate({ to: '/forms/intake' })}>
          New patient
        </Button>
      }
    >
      <PatientSearch
        variant="inline"
        query={query}
        onQueryChange={setQuery}
        results={query.trim().length >= 2 ? (results.data ?? []) : []}
        loading={results.loading && query.trim().length >= 2}
        onSelect={(patient) =>
          patient.id && navigate({ to: '/patients/$id', params: { id: patient.id } })
        }
      />
      <PatientTable
        patients={all.data ?? []}
        loading={all.loading && !all.data}
        defaultSort={{ key: 'name', direction: 'asc' }}
        onSelect={(patient) => navigate({ to: '/patients/$id', params: { id: patient.id } })}
        caption="Every registered patient. Select a row to open the chart."
      />
    </AppLayout>
  )
}
