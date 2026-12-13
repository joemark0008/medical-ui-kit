import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { PatientPage } from '@/feature/patients/shared/PatientPage'
import { ChartBody } from '@/feature/patients/chart/components/ChartBody'

export function PatientChartPage({ id }: { id: string }) {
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
