import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { AllergyList } from '@/components/allergy-list'
import { AppShell } from '@/components/app-shell'
import { CareTeamCard } from '@/components/care-team-card'
import { ClinicalNote } from '@/components/clinical-note'
import { EncounterTimeline } from '@/components/encounter-timeline'
import { ImmunizationList } from '@/components/immunization-list'
import { LabResultTable } from '@/components/lab-result-table'
import { MedicationList } from '@/components/medication-list'
import { OrderList } from '@/components/order-list'
import { PageState } from '@/components/page-state'
import { PatientBanner } from '@/components/patient-banner'
import { ProblemList } from '@/components/problem-list'
import { Button } from '@/components/ui/button'
import { VitalsCard } from '@/components/vitals-card'
import { VitalsChart } from '@/components/vitals-chart'
import { getChart } from '@/api'
import { timeZone } from '@/data/clinic'
import { demoNow } from '@/data/schedule'
import { useAsync } from '@/lib/use-async'

export const Route = createFileRoute('/_app/patients/$id/')({ component: ChartPage })

const sections = [
  { id: 'summary', label: 'Summary' },
  { id: 'results', label: 'Results' },
  { id: 'notes', label: 'Notes' },
  { id: 'orders', label: 'Orders' },
]

function ChartPage() {
  const { id } = Route.useParams()
  const navigate = useNavigate()
  const result = useAsync(() => getChart(id), `chart:${id}`)
  const patient = result.data?.patient
  const chart = result.data?.chart

  return (
    <AppShell
      title={patient?.name ?? 'Patient'}
      crumbs={[{ label: 'Patients', href: '/patients' }, { label: patient?.name ?? '…' }]}
      actions={
        <>
          <Button
            size="sm"
            variant="outline"
            onClick={() => navigate({ to: '/patients/$id/consent', params: { id } })}
          >
            Consent
          </Button>
          <Button
            size="sm"
            onClick={() => navigate({ to: '/patients/$id/vitals', params: { id } })}
          >
            Record vitals
          </Button>
        </>
      }
    >
      {result.loading && !result.data ? <PageState>Loading chart…</PageState> : null}
      {!result.loading && !result.data ? <PageState>No patient with id {id}.</PageState> : null}
      {patient && chart ? (
        <>
          <PatientBanner patient={patient} now={demoNow} />
          <nav aria-label="Chart sections" className="flex flex-wrap gap-1">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-muted-foreground hover:text-foreground rounded-md px-2 py-1 text-sm underline-offset-4 hover:underline"
              >
                {s.label}
              </a>
            ))}
          </nav>
          <section id="summary" aria-labelledby="summary-h" className="grid gap-4 xl:grid-cols-3">
            <h2 id="summary-h" className="sr-only">
              Summary
            </h2>
            <div className="xl:col-span-2">
              <VitalsCard vitals={chart.vitals} takenAt={chart.vitalsTakenAt} timeZone={timeZone} />
            </div>
            <AllergyList allergies={chart.allergies} status={chart.allergyStatus} />
            <MedicationList medications={chart.medications} max={5} />
            <ProblemList problems={chart.problems} max={5} />
            <CareTeamCard members={chart.careTeam} />
          </section>
          <section id="results" aria-labelledby="results-h" className="grid gap-4 xl:grid-cols-2">
            <h2 id="results-h" className="text-base font-semibold xl:col-span-2">
              Results
            </h2>
            <LabResultTable
              results={chart.labs}
              timeZone={timeZone}
              className="xl:col-span-2"
              emptyMessage="No results on file."
            />
            {chart.heartRate.length > 0 ? (
              <VitalsChart kind="heartRate" points={chart.heartRate} timeZone={timeZone} />
            ) : null}
            {chart.bloodPressureSystolic.length > 0 ? (
              <VitalsChart
                kind="systolic"
                label="Systolic blood pressure"
                unit="mmHg"
                range={{ low: 90, high: 139, criticalLow: 80, criticalHigh: 180 }}
                points={chart.bloodPressureSystolic}
                timeZone={timeZone}
              />
            ) : null}
            <ImmunizationList immunizations={chart.immunizations} max={6} />
          </section>
          <section id="notes" aria-labelledby="notes-h" className="grid gap-4 xl:grid-cols-2">
            <h2 id="notes-h" className="text-base font-semibold xl:col-span-2">
              Notes and history
            </h2>
            <div className="flex flex-col gap-4">
              {chart.notes.length === 0 ? (
                <PageState>No notes yet.</PageState>
              ) : (
                chart.notes.map((note) => (
                  <ClinicalNote key={note.id} note={note} timeZone={timeZone} collapsible />
                ))
              )}
            </div>
            <EncounterTimeline encounters={chart.encounters} timeZone={timeZone} max={6} />
          </section>
          <section id="orders" aria-labelledby="orders-h" className="flex flex-col gap-4">
            <h2 id="orders-h" className="text-base font-semibold">
              Orders
            </h2>
            <OrderList orders={chart.orders} timeZone={timeZone} />
          </section>
        </>
      ) : null}
    </AppShell>
  )
}
