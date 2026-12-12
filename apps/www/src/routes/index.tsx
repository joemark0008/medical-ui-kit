import { Link, createFileRoute } from '@tanstack/react-router'
import { CodeBlock } from '@/components/code-block'
import { Button } from '@/components/ui/button'
import { PatientBannerDemo } from '@/demos/patient-banner'
import { site } from '@/site'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="space-y-12">
      <section className="space-y-4 py-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Medical UI components for React
        </h1>
        <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
          Built on shadcn/ui. Installed with the shadcn CLI. The source lands in your project, so
          you own it and change it as your clinic needs.
        </p>
        <div className="flex justify-center gap-3">
          <Button asChild>
            <Link to="/docs/installation">Get started</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/components">Components</Link>
          </Button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Install a component</h2>
        <CodeBlock language="sh" code={`npx shadcn@latest add ${site.namespace}/patient-banner`} />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Preview</h2>
        <div className="rounded-xl border p-6">
          <PatientBannerDemo />
        </div>
      </section>
    </div>
  )
}
