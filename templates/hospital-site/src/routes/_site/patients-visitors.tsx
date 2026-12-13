import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useAsync } from '@/components/use-async'
import { getVisitorInfo } from '@/api/site'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/patients-visitors')({ component: VisitorsPage })

function VisitorsPage() {
  useDocumentTitle('Patients & visitors')
  const info = useAsync(getVisitorInfo, 'visitors')
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Patients & visitors"
        title="Visiting hours and admissions"
        intro="When you can visit, how a planned admission works and what to bring."
        actions={
          <Button asChild variant="outline">
            <a href="/faq">More questions</a>
          </Button>
        }
      />
      <section aria-labelledby="visiting" className="mb-12">
        <h2 id="visiting" className="text-2xl font-semibold tracking-tight">
          Visiting hours
        </h2>
        <Table className="mt-4">
          <TableHeader>
            <TableRow>
              <TableHead>Area</TableHead>
              <TableHead>Times</TableHead>
              <TableHead>Note</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {(info?.visitingHours ?? []).map((row) => (
              <TableRow key={row.area}>
                <TableCell className="font-medium">{row.area}</TableCell>
                <TableCell>{row.times}</TableCell>
                <TableCell className="text-muted-foreground">{row.note}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>
      <div className="grid gap-12 lg:grid-cols-2">
        <section aria-labelledby="admissions">
          <h2 id="admissions" className="text-2xl font-semibold tracking-tight">
            Planned admissions
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 leading-7">
            {(info?.admissionSteps ?? []).map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
        <section aria-labelledby="bring">
          <h2 id="bring" className="text-2xl font-semibold tracking-tight">
            What to bring
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">
            {(info?.whatToBring ?? []).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
