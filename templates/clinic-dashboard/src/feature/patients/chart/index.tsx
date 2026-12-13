import { useNavigate } from '@tanstack/react-router'
import { AppLayout } from '@/layout/AppLayout'
import { PageState } from '@/components/page-state'
import { Button } from '@/components/ui/button'
import { useAsync } from '@/hooks/useAsync'
import { getChart } from '@/feature/patients/chart/operations'
import { ChartBody } from '@/feature/patients/chart/components/ChartBody'

export function ChartPage({ id }: { id: string }) {
  const navigate = useNavigate()
  const result = useAsync(() => getChart(id), `chart:${id}`)
  const patient = result.data?.patient
  const chart = result.data?.chart

  return (
    <AppLayout
      title={patient?.name ?? 'Patient'}
      crumbs={[{ label: 'Patients', href: '/patients' }]}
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
      {patient && chart ? <ChartBody patient={patient} chart={chart} /> : null}
    </AppLayout>
  )
}
