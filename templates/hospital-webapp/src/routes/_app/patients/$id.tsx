import { useEffect, useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { addFluidEntry, demoNow, getChart, listOrders, type Chart, type Inpatient } from '@/api'
import { AllergyList } from '@/components/allergy-list'
import { CareTeamCard } from '@/components/care-team-card'
import { ClinicalNote } from '@/components/clinical-note'
import { EncounterTimeline } from '@/components/encounter-timeline'
import { FluidBalance } from '@/components/fluid-balance'
import { GrowthChart } from '@/components/growth-chart'
import { LabResultTable } from '@/components/lab-result-table'
import { MedicationListTable } from '@/components/medication-list-table'
import { OrderList } from '@/components/order-list'
import { PageLoading } from '@/components/page-state'
import { PatientBanner } from '@/components/patient-banner'
import { PatientPage } from '@/components/patient-page'
import { ProblemList } from '@/components/problem-list'
import { Button } from '@/components/ui/button'
import { VitalsCard } from '@/components/vitals-card'
import { VitalsChart } from '@/components/vitals-chart'
import type { Order } from '@/lib/medkit'

export const Route = createFileRoute('/_app/patients/$id')({ component: ChartPage })

function ChartPage() {
  const { id } = Route.useParams()
  return (
    <PatientPage
      id={id}
      section="chart"
      title="Chart"
      actions={
        <Button asChild size="sm">
          <Link to="/patients/$id/vitals" params={{ id }}>
            Record vitals
          </Link>
        </Button>
      }
    >
      {(patient) => <ChartBody patient={patient} />}
    </PatientPage>
  )
}

function ChartBody({ patient }: { patient: Inpatient }) {
  const [chart, setChart] = useState<Chart | null>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [version, setVersion] = useState(0)
  useEffect(() => {
    let live = true
    void Promise.all([getChart(patient.id), listOrders({ patientId: patient.id })]).then(
      ([c, o]) => {
        if (!live) return
        setChart({ ...c })
        setOrders(o)
      },
    )
    return () => {
      live = false
    }
  }, [patient.id, version])
  if (!chart) return <PageLoading rows={4} />

  const growth = chart.growth
  return (
    <div className="grid gap-6">
      <PatientBanner
        patient={patient}
        now={demoNow}
        actions={
          <span className="text-muted-foreground text-sm">
            {patient.bed} · {patient.service} · {patient.attending}
          </span>
        }
      />
      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="grid gap-6">
          <VitalsCard vitals={chart.vitals} takenAt={chart.vitalsTakenAt} timeZone="Asia/Manila" />
          <div className="grid gap-6 md:grid-cols-2">
            <VitalsChart
              kind="heartRate"
              points={chart.heartRate}
              timeZone="Asia/Manila"
              range={chart.vitals.find((v) => v.kind === 'heartRate')?.range}
            />
            <VitalsChart
              kind="temperature"
              points={chart.temperature}
              timeZone="Asia/Manila"
              fractionDigits={1}
            />
          </div>
          {growth ? (
            <GrowthChart
              measurements={growth.measurements}
              references={growth.references}
              measure="weight"
            />
          ) : null}
          <MedicationListTable
            medications={chart.medications}
            status={chart.medications.length ? 'known' : 'unknown'}
          />
          <LabResultTable
            results={chart.labs}
            timeZone="Asia/Manila"
            emptyMessage="No results this admission"
          />
          <FluidBalance
            entries={chart.fluids}
            timeZone="Asia/Manila"
            now={demoNow}
            groupBy="shift"
            onAdd={(entry) => addFluidEntry(patient.id, entry).then(() => setVersion((v) => v + 1))}
          />
          {chart.notes.map((note) => (
            <ClinicalNote key={note.id} note={note} timeZone="Asia/Manila" collapsible />
          ))}
        </div>
        <div className="grid content-start gap-6">
          <AllergyList
            allergies={chart.allergies}
            status={patient.allergies ? (chart.allergies.length ? 'known' : 'none') : 'unknown'}
          />
          <ProblemList problems={chart.problems} now={demoNow} />
          <OrderList orders={orders} groupBy="status" timeZone="Asia/Manila" title="Orders" />
          <CareTeamCard members={chart.careTeam} />
          <EncounterTimeline encounters={chart.encounters} timeZone="Asia/Manila" />
        </div>
      </div>
    </div>
  )
}
