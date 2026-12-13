import { Link, createFileRoute } from '@tanstack/react-router'
import { CodeBlock } from '@/components/code-block'
import { site } from '@/site'

export const Route = createFileRoute('/docs/starters')({ component: Starters })

/** The starter templates in the repository's templates/ folder. */
export const starters = [
  {
    name: 'clinic-dashboard',
    title: 'Clinic dashboard',
    kind: 'Web app',
    summary:
      'Outpatient app: sign-in, overview with stats, schedule and tasks, patient list and search, a full patient chart, the schedule grid, intake, vitals entry and consent forms.',
  },
  {
    name: 'hospital-webapp',
    title: 'Hospital web app',
    kind: 'Web app',
    summary:
      'Inpatient app: ward overview with bed board and tasks, emergency board with triage, patient chart with fluid balance and growth chart, orders, discharge summary, theatre and clinic schedule.',
  },
  {
    name: 'clinic-site',
    title: 'Clinic website',
    kind: 'Website',
    summary:
      'Public site for a practice: home, services, doctor directory and profiles, locations and hours, insurance, appointment request, FAQ, health articles, contact.',
  },
  {
    name: 'hospital-site',
    title: 'Hospital website',
    kind: 'Website',
    summary:
      'Public site for a hospital: emergency line, departments, find a doctor, patients and visitors, locations, insurance, appointment request, news.',
  },
] as const

const copyCommand = (name: string) =>
  `npx degit ${site.github.replace('https://github.com/', '')}/templates/${name} my-${name}
cd my-${name}
npm install
npm run dev`

function Starters() {
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-12">
      <header className="flex flex-col gap-2">
        <p className="type-eyebrow">Docs</p>
        <h1 className="type-display">Starters</h1>
        <p className="text-muted-foreground">
          Four complete apps to copy and make your own: two web apps and two websites, built on the
          same stack as this site (Vite, React, TanStack Router, Tailwind CSS 4) with every page
          wired to fictional data. The MedKit component code is inside each starter, in{' '}
          <code className="font-mono">src/components</code>, as if you had run{' '}
          <code className="font-mono">shadcn add</code> for every item: edit anything.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="type-title">Pick one</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {starters.map((starter) => (
            <li key={starter.name} className="bg-card flex flex-col gap-2 rounded-xl border p-4">
              <p className="type-eyebrow">{starter.kind}</p>
              <h3 className="font-semibold">{starter.title}</h3>
              <p className="text-muted-foreground text-sm">{starter.summary}</p>
              <a
                href={`${site.github}/tree/main/templates/${starter.name}`}
                target="_blank"
                rel="noreferrer"
                className="mt-auto text-sm font-medium underline underline-offset-4"
              >
                templates/{starter.name}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="type-title">Copy and run</h2>
        <p className="text-sm">
          Each starter is a standalone project: its own{' '}
          <code className="font-mono">package.json</code>, Vite config and tests, nothing imported
          from the rest of the repository. Copy the folder (degit takes a sub-folder of a
          repository) and run it:
        </p>
        <CodeBlock language="sh" code={copyCommand('clinic-dashboard')} />
        <p className="text-muted-foreground text-sm">
          Every starter has a README with its folder map, the data layer and how to replace it with
          your backend, and a Dockerfile that serves the built site from nginx.
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="type-title">What is inside</h2>
        <ul className="flex flex-col gap-2 text-sm">
          <li>
            <strong>Feature folders with their own operations.</strong> Each domain lives in{' '}
            <code className="font-mono">src/feature/&lt;domain&gt;</code>: its pages plus an{' '}
            <code className="font-mono">operations.ts</code> of async functions over the fictional
            records in <code className="font-mono">src/data</code>. Point those functions at your
            backend and the pages do not change; routes in{' '}
            <code className="font-mono">src/routes</code> only mount the pages.
          </li>
          <li>
            <strong>Mock sign-in in the web apps.</strong> A flag in local storage, no real
            authentication: swap it for your identity provider.
          </li>
          <li>
            <strong>Theme.</strong> MedKit tokens, light and dark with a toggle, applied before the
            first paint. Change the palette with the{' '}
            <Link to="/docs/customizer" className="underline underline-offset-4">
              customizer
            </Link>{' '}
            and paste its CSS into <code className="font-mono">src/styles/tokens.css</code>.
          </li>
          <li>
            <strong>Add more items.</strong> <code className="font-mono">components.json</code>{' '}
            already registers the <code className="font-mono">{site.namespace}</code> registry, so{' '}
            <code className="font-mono">npx shadcn@latest add {site.namespace}/&lt;item&gt;</code>{' '}
            works out of the box.
          </li>
          <li>
            <strong>Fictional data.</strong> Names, numbers and records are invented. Replace them
            before you show the app to anyone as real.
          </li>
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="type-title">For an AI agent</h2>
        <p className="text-sm">
          Tell your agent to start from a starter: "Copy the MedKit clinic-site starter and change
          the brand, services and doctors to ours." The{' '}
          <Link to="/docs/ai" className="underline underline-offset-4">
            AI tools
          </Link>{' '}
          page covers the Markdown docs and the skill that give it the rest.
        </p>
      </section>
    </article>
  )
}
