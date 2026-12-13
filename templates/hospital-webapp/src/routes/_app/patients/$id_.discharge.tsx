import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { demoNow, getDischargeSummary } from '@/api'
import { DischargeSummary } from '@/components/discharge-summary'
import { PageLoading } from '@/components/page-state'
import { PatientPage } from '@/components/patient-page'
import type { DischargeSummaryRecord } from '@/lib/medkit'

export const Route = createFileRoute('/_app/patients/$id_/discharge')({ component: DischargePage })

function DischargePage() {
  const { id } = Route.useParams()
  const [summary, setSummary] = useState<DischargeSummaryRecord | null>(null)
  useEffect(() => {
    let live = true
    void getDischargeSummary(id).then((s) => live && setSummary(s))
    return () => {
      live = false
    }
  }, [id])
  return (
    <PatientPage id={id} section="discharge" title="Discharge summary">
      {() =>
        summary ? (
          <DischargeSummary
            summary={summary}
            now={demoNow}
            timeZone="Asia/Manila"
            showPatient
            printable
            collapsible
          />
        ) : (
          <PageLoading />
        )
      }
    </PatientPage>
  )
}
