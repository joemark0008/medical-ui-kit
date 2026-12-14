import type { ReactNode } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { AppWindow, ArrowUpRight, Globe } from 'lucide-react'
import { CodeBlock } from '@/components/code-block'
import { Badge } from '@/components/ui/badge'
import { site } from '@/site'

export const Route = createFileRoute('/docs/starters')({ component: Starters })

/** The starter templates in the repository's templates/ folder. */
export const starters = [
  {
    name: 'clinic-dashboard',
    title: 'Clinic dashboard',
    kind: 'Web app',
    port: 5174,
    signIn: 'Sign in with any email and password.',
    summary:
      'Outpatient app: sign-in, overview with stats, schedule and tasks, patient list and search, a full patient chart, the schedule grid, intake, vitals entry and consent forms.',
    bestFor: 'Clinics and outpatient departments that need a staff-facing app.',
  },
  {
    name: 'hospital-webapp',
    title: 'Hospital web app',
    kind: 'Web app',
    port: 5176,
    signIn: 'Sign in with any name. The demo "today" is 12 December 2026.',
    summary:
      'Inpatient app: ward overview with bed board and tasks, emergency board with triage, patient chart with fluid balance and growth chart, orders, discharge summary, theatre and clinic schedule.',
    bestFor: 'Wards, emergency and inpatient teams.',
  },
  {
    name: 'clinic-site',
    title: 'Clinic website',
    kind: 'Website',
    port: 5175,
    signIn: null,
    summary:
      'Public site for a practice: home, services, doctor directory and profiles, locations and hours, insurance, appointment request, FAQ, health articles, contact.',
    bestFor: 'A practice or small clinic that needs a public site.',
  },
  {
    name: 'hospital-site',
    title: 'Hospital website',
    kind: 'Website',
    port: 5177,
    signIn: null,
    summary:
      'Public site for a hospital: emergency line, departments, find a doctor, patients and visitors, locations, insurance, appointment request, news.',
    bestFor: 'A hospital with departments, an emergency line and many doctors.',
  },
] as const

type Starter = (typeof starters)[number]

const repo = site.github.replace('https://github.com/', '')

const commands = (name: string) => ({
  copy: `npx degit ${repo}/templates/${name}#main my-app`,
  run: `cd my-app
npm install
npm run dev`,
  ship: `docker build -t my-app .
docker run -p 8080:80 my-app`,
})

function Starters() {
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-12">
      <header className="flex flex-col gap-3">
        <p className="type-eyebrow">Docs</p>
        <h1 className="type-display">Starters</h1>
        <p className="text-muted-foreground text-base">
          Four complete apps to copy and make your own. Pick one, paste three commands, and it runs
          on your machine with fictional data. Each starter uses the same stack as this site (Vite,
          React, TanStack Router, Tailwind CSS 4) and already has the MedKit component code in{' '}
          <code className="font-mono">src/components</code>, so you can edit anything.
        </p>
      </header>

      <section aria-labelledby="pick" className="flex flex-col gap-4">
        <h2 id="pick" className="type-title">
          1. Pick a starter
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {starters.map((starter) => (
            <li key={starter.name}>
              <a
                href={`#${starter.name}`}
                className="bg-card hover:border-primary/40 group flex h-full flex-col gap-2 rounded-xl border p-4 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <KindIcon kind={starter.kind} />
                  <span className="font-semibold">{starter.title}</span>
                  <Badge variant="outline" className="ml-auto">
                    {starter.kind}
                  </Badge>
                </span>
                <span className="text-muted-foreground text-sm">{starter.bestFor}</span>
                <span className="text-primary mt-auto text-sm font-medium">Setup steps ↓</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="before" className="flex flex-col gap-3">
        <h2 id="before" className="type-title">
          2. Before you start
        </h2>
        <ul className="text-muted-foreground flex list-disc flex-col gap-1 pl-5 text-sm">
          <li>
            <strong className="text-foreground">Node.js 22</strong> (20.19 or newer works) and npm.
          </li>
          <li>
            Nothing else. <code className="font-mono">degit</code> runs through{' '}
            <code className="font-mono">npx</code> and copies only the starter folder, with no git
            history. Run <code className="font-mono">git init</code> afterwards if you want one.
          </li>
          <li>Docker only if you want the production image (the last step of each starter).</li>
        </ul>
      </section>

      <section aria-labelledby="setup" className="flex flex-col gap-6">
        <h2 id="setup" className="type-title">
          3. Copy, run, ship
        </h2>
        {starters.map((starter) => (
          <StarterGuide key={starter.name} starter={starter} />
        ))}
      </section>

      <section aria-labelledby="inside" className="flex flex-col gap-4">
        <h2 id="inside" className="type-title">
          What is inside every starter
        </h2>
        <dl className="grid gap-3 sm:grid-cols-2">
          <Fact title="Feature folders">
            Each domain lives in <code className="font-mono">src/feature/&lt;domain&gt;</code>: its
            pages plus an <code className="font-mono">operations.ts</code> of async functions over
            the fictional records in <code className="font-mono">src/data</code>. Point those
            functions at your backend and the pages do not change.
          </Fact>
          <Fact title="Mock sign-in (web apps)">
            A flag in local storage, no real authentication. Swap it for your identity provider.
          </Fact>
          <Fact title="Theme">
            Light and dark with a toggle. Change the palette in the{' '}
            <Link to="/docs/customizer" className="underline underline-offset-4">
              customizer
            </Link>{' '}
            and paste its CSS into <code className="font-mono">src/styles/tokens.css</code>.
          </Fact>
          <Fact title="More components">
            <code className="font-mono">components.json</code> already registers{' '}
            <code className="font-mono">{site.namespace}</code>, so{' '}
            <code className="font-mono">npx shadcn@latest add {site.namespace}/&lt;item&gt;</code>{' '}
            works out of the box.
          </Fact>
          <Fact title="Tests, README, Dockerfile">
            <code className="font-mono">npm test</code> runs the page tests; the README has the
            folder map; the Dockerfile serves the build from nginx.
          </Fact>
          <Fact title="Fictional data">
            Names, numbers and records are invented. Replace them before you show the app to anyone
            as real.
          </Fact>
        </dl>
      </section>

      <section aria-labelledby="agent" className="flex flex-col gap-3">
        <h2 id="agent" className="type-title">
          With an AI agent
        </h2>
        <p className="text-sm">Paste a prompt like this into your coding agent:</p>
        <CodeBlock
          language="plaintext"
          code={`Copy the MedKit clinic-site starter:
  ${commands('clinic-site').copy}
Then change the brand, services and doctors to ours.`}
        />
        <p className="text-muted-foreground text-sm">
          The{' '}
          <Link to="/docs/ai" className="underline underline-offset-4">
            AI tools
          </Link>{' '}
          page covers the Markdown docs and the skill that give it the rest.
        </p>
      </section>
    </article>
  )
}

function KindIcon({ kind }: { kind: Starter['kind'] }) {
  const Icon = kind === 'Website' ? Globe : AppWindow
  return (
    <span className="bg-primary/10 text-primary flex size-7 shrink-0 items-center justify-center rounded-lg">
      <Icon aria-hidden="true" className="size-4" />
    </span>
  )
}

function StarterGuide({ starter }: { starter: Starter }) {
  const cmd = commands(starter.name)
  return (
    <section
      id={starter.name}
      aria-labelledby={`${starter.name}-title`}
      className="bg-card flex scroll-mt-20 flex-col gap-5 rounded-2xl border p-5 sm:p-6"
    >
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <KindIcon kind={starter.kind} />
          <h3 id={`${starter.name}-title`} className="text-lg font-semibold tracking-tight">
            {starter.title}
          </h3>
          <Badge variant="outline">{starter.kind}</Badge>
          <a
            href={`${site.github}/tree/main/templates/${starter.name}`}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-foreground ml-auto inline-flex items-center gap-1 font-mono text-xs underline-offset-4 hover:underline"
          >
            templates/{starter.name}
            <ArrowUpRight aria-hidden="true" className="size-3" />
          </a>
        </div>
        <p className="text-muted-foreground text-sm">{starter.summary}</p>
      </div>

      <ol className="flex flex-col gap-5">
        <Step n={1} title="Copy the starter into a new folder">
          <CodeBlock language="sh" code={cmd.copy} />
        </Step>
        <Step n={2} title="Install and start the dev server">
          <CodeBlock language="sh" code={cmd.run} />
          <p className="text-muted-foreground text-sm">
            Open <code className="text-foreground font-mono">http://localhost:{starter.port}</code>.
            {starter.signIn ? ` ${starter.signIn}` : ''}
          </p>
        </Step>
        <Step n={3} title="Build and serve it (optional)">
          <CodeBlock language="sh" code={cmd.ship} />
          <p className="text-muted-foreground text-sm">
            Serves the production build on{' '}
            <code className="text-foreground font-mono">http://localhost:8080</code>. Without
            Docker, <code className="font-mono">npm run build</code> writes static files to{' '}
            <code className="font-mono">dist/</code>.
          </p>
        </Step>
      </ol>
    </section>
  )
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2">
      <span className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-full text-xs font-semibold">
        {n}
      </span>
      <p className="self-center text-sm font-medium">{title}</p>
      <div className="col-start-2 flex min-w-0 flex-col gap-2">{children}</div>
    </li>
  )
}

function Fact({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border p-4">
      <dt className="text-sm font-semibold">{title}</dt>
      <dd className="text-muted-foreground text-sm">{children}</dd>
    </div>
  )
}
