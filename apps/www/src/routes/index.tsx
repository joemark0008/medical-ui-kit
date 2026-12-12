import { Link, createFileRoute } from '@tanstack/react-router'
import { CodeBlock } from '@/components/code-block'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PatientSummaryDemo } from '@/demos/patient-summary'
import { docsItems } from '@/docs/registry'
import { site } from '@/site'

export const Route = createFileRoute('/')({ component: Home })

const statuses = [
  {
    name: 'Normal',
    token: 'medkit-normal',
    badge: 'bg-medkit-normal-soft text-medkit-normal',
    note: 'Inside the reference range. Quiet on purpose.',
  },
  {
    name: 'Abnormal',
    token: 'medkit-abnormal',
    badge: 'bg-medkit-abnormal-soft text-medkit-abnormal',
    note: 'Outside the range: "Low" or "High", always in words.',
  },
  {
    name: 'Critical',
    token: 'medkit-critical',
    badge: 'bg-medkit-critical-soft text-medkit-critical',
    note: 'Past the critical bound. The only place red is allowed.',
  },
]

function Home() {
  return (
    <div className="flex flex-col gap-16">
      <section className="flex min-w-0 flex-col gap-8">
        <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <div className="flex min-w-0 flex-col gap-4">
            <p className="type-eyebrow">Open source · shadcn registry</p>
            <h1 className="type-display">Clinical UI for React, built on shadcn/ui.</h1>
          </div>
          <div className="flex min-w-0 flex-col gap-4">
            <p className="text-muted-foreground max-w-prose text-base">
              Patient banners, ward lists, vital signs with reference ranges. Installed with the
              shadcn CLI, so the source lands in your project and you change it as your clinic
              needs.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/docs/installation">Get started</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/components">Browse {docsItems.length} components</Link>
              </Button>
            </div>
            <CodeBlock language="sh" code={`npx shadcn@latest add ${site.namespace}/vitals-card`} />
          </div>
        </div>
        <div className="bg-dotgrid min-w-0 rounded-xl border p-3 sm:p-6">
          <PatientSummaryDemo />
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <div>
          <p className="type-eyebrow">Status language</p>
          <h2 className="type-title mt-2">Three colours, reserved for clinical state.</h2>
        </div>
        <ul className="grid gap-4 sm:grid-cols-3">
          {statuses.map((status) => (
            <li key={status.name} className="bg-card flex flex-col gap-3 rounded-xl border p-4">
              <Badge variant="outline" className={`border-transparent ${status.badge}`}>
                {status.name}
              </Badge>
              <p className="text-sm">{status.note}</p>
              <code className="text-muted-foreground font-mono text-xs">text-{status.token}</code>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-6">
        <div>
          <p className="type-eyebrow">How it works</p>
          <h2 className="type-title mt-2">Yours after one command.</h2>
        </div>
        <ol className="grid gap-4 sm:grid-cols-3">
          {[
            ['Register', `Add ${site.namespace} to components.json once.`],
            ['Add', 'npx shadcn add pulls the item, its shadcn primitives and the shared helpers.'],
            ['Own', 'The file is in your components folder. Edit ranges, columns, anything.'],
          ].map(([title, body], index) => (
            <li key={title} className="flex gap-3">
              <span className="bg-primary text-primary-foreground flex size-7 shrink-0 items-center justify-center rounded-lg text-sm font-semibold">
                {index + 1}
              </span>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-muted-foreground text-sm">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
