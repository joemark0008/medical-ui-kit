import { useEffect, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { AppLayout } from '@/layout/AppLayout'
import { PageLoading } from '@/components/page-state'
import { PatientSearch } from '@/components/patient-search'
import { PatientTable } from '@/components/patient-table'
import { Button } from '@/components/ui/button'
import { demoNow } from '@/constants/demo'
import { listPatients, type Inpatient } from '@/feature/patients/operations'
import { listWards, type Ward } from '@/feature/wards/operations'

export function PatientListPage() {
  const navigate = useNavigate()
  const [wards, setWards] = useState<Ward[]>([])
  const [wardId, setWardId] = useState<string | undefined>(undefined)
  const [loaded, setLoaded] = useState<{ wardId: string | undefined; list: Inpatient[] } | null>(
    null,
  )
  const patients = loaded && loaded.wardId === wardId ? loaded.list : null
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Inpatient[]>([])

  useEffect(() => {
    void listWards().then(setWards)
  }, [])
  useEffect(() => {
    let live = true
    void listPatients({ wardId }).then((list) => live && setLoaded({ wardId, list }))
    return () => {
      live = false
    }
  }, [wardId])
  useEffect(() => {
    let live = true
    void listPatients({ query }).then((list) => live && setResults(list))
    return () => {
      live = false
    }
  }, [query])

  const open = (id: string) => navigate({ to: '/patients/$id', params: { id } })

  return (
    <AppLayout
      title="Patients"
      actions={
        <div role="group" aria-label="Ward" className="flex gap-1">
          <Button
            size="sm"
            variant={wardId ? 'ghost' : 'secondary'}
            aria-pressed={!wardId}
            onClick={() => setWardId(undefined)}
          >
            All
          </Button>
          {wards.map((w) => (
            <Button
              key={w.id}
              size="sm"
              variant={w.id === wardId ? 'secondary' : 'ghost'}
              aria-pressed={w.id === wardId}
              onClick={() => setWardId(w.id)}
            >
              {w.name.split(' (')[0]}
            </Button>
          ))}
        </div>
      }
    >
      <div className="grid gap-6">
        <div className="max-w-xl">
          <PatientSearch
            results={results}
            query={query}
            onQueryChange={setQuery}
            onSelect={(p) => p.id && open(p.id)}
            now={demoNow}
          />
        </div>
        {patients ? (
          <PatientTable
            patients={patients}
            now={demoNow}
            sortable
            caption={`${patients.length} inpatients${wardId ? ` on ${wards.find((w) => w.id === wardId)?.name ?? 'the ward'}` : ''}`}
            onSelect={(p) => open(p.id)}
            renderActions={(p) => (
              <Button size="sm" variant="ghost" onClick={() => open(p.id)}>
                Open chart
              </Button>
            )}
          />
        ) : (
          <PageLoading />
        )}
      </div>
    </AppLayout>
  )
}
