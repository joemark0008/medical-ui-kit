import { useEffect, useState } from 'react'
import { DischargeSummary } from '@/components/discharge-summary'
import { PageLoading } from '@/components/page-state'
import { PatientPage } from '@/feature/patients/shared/PatientPage'
import type { DischargeSummaryRecord } from '@/lib/medkit'
import { demoNow } from '@/constants/demo'
import { getDischargeSummary } from '@/feature/patients/discharge/operations'

export function DischargeSummaryPage({ id }: { id: string }) {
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
