import type { ComponentType, ReactNode } from 'react'
import { Link, createFileRoute, type LinkProps } from '@tanstack/react-router'
import {
  Accessibility,
  ArrowRight,
  Bot,
  LayoutTemplate,
  Package,
  Palette,
  Terminal,
} from 'lucide-react'
import { CodeBlock } from '@/components/code-block'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { AllergyListDemo } from '@/demos/allergy-list'
import { LabResultTableDemo } from '@/demos/lab-result-table'
import { MedicationListDemo } from '@/demos/medication-list'
import { PatientSummaryDemo } from '@/demos/patient-summary'
import { VitalsCardDemo } from '@/demos/vitals-card'
import { docsCategories, docsItems, pageItems } from '@/docs/registry'
import { cn } from '@/lib/utils'
import { site } from '@/site'

export const Route = createFileRoute('/')({ component: Home })

const designCount = docsItems.filter((item) => item.designOf).length
const componentCount = docsItems.filter((item) => item.type === 'component').length

const stats = [
  { value: componentCount, label: 'Components and designs' },
  { value: designCount, label: 'Alternative designs' },
  { value: docsCategories.length, label: 'Categories' },
  { value: 'MIT', label: 'Licensed, yours to edit' },
]

const showcase: { id: string; label: string; demo: ComponentType }[] = [
  { id: 'summary', label: 'Patient summary', demo: PatientSummaryDemo },
  { id: 'vitals', label: 'Vital signs', demo: VitalsCardDemo },
  { id: 'labs', label: 'Lab results', demo: LabResultTableDemo },
  { id: 'medications', label: 'Medications', demo: MedicationListDemo },
  { id: 'allergies', label: 'Allergies', demo: AllergyListDemo },
]

const features: {
  icon: ComponentType<{ className?: string }>
  title: string
  body: string
  link?: { to: LinkProps['to']; label: string }
  wide?: boolean
  npm?: boolean
}[] = [
  {
    icon: Terminal,
    title: 'Source, not a dependency',
    body: 'The shadcn CLI copies each item into your components folder with its primitives and shared helpers. Change reference ranges, columns and copy without forking a package.',
    link: { to: '/docs/installation', label: 'Installation' },
    wide: true,
  },
  {
    icon: Palette,
    title: 'Themeable',
    body: 'Presets and a live customizer. Clinical status colours stay fixed while the brand moves.',
    link: { to: '/docs/customizer', label: 'Open the customizer' },
  },
  {
    icon: Accessibility,
    title: 'Accessible by default',
    body: 'Semantic tables, lists and landmarks. Status always carries words, never colour alone.',
  },
  {
    icon: Bot,
    title: 'Ready for agents',
    body: 'llms.txt, a Markdown page per item and an agent skill, so your coding assistant builds with MedKit correctly.',
    link: { to: '/docs/ai', label: 'Docs for AI' },
  },
  {
    icon: LayoutTemplate,
    title: 'Starter templates',
    body: 'Vite and TanStack Router apps with sign-in, a dashboard shell and patient screens wired up.',
    link: { to: '/docs/starters', label: 'Browse starters' },
  },
  {
    icon: Package,
    title: 'Or install from npm',
    npm: true,
    body: `Prefer a package? ${site.npmPackage} bundles the same sources with compiled styles.`,
  },
]

const statuses = [
  {
    name: 'Normal',
    token: 'medkit-normal',
    badge: 'bg-medkit-normal-soft text-medkit-normal',
    bar: 'bg-medkit-normal',
    note: 'Inside the reference range. Quiet on purpose.',
  },
  {
    name: 'Abnormal',
    token: 'medkit-abnormal',
    badge: 'bg-medkit-abnormal-soft text-medkit-abnormal',
    bar: 'bg-medkit-abnormal',
    note: 'Outside the range: "Low" or "High", always in words.',
  },
  {
    name: 'Critical',
    token: 'medkit-critical',
    badge: 'bg-medkit-critical-soft text-medkit-critical',
    bar: 'bg-medkit-critical',
    note: 'Past the critical bound. The only place red is allowed.',
  },
]

const steps = [
  ['Register', `Add ${site.namespace} to components.json once.`],
  ['Add', 'npx shadcn add pulls the item, its shadcn primitives and the shared helpers.'],
  ['Own', 'The file is in your components folder. Edit ranges, columns, anything.'],
] as const

function Home() {
  return (
    <div className="flex flex-col gap-24 sm:gap-32">
      <Hero />
      <Showcase />
      <Features />
      <Categories />
      <StatusLanguage />
      <HowItWorks />
      <ClosingCta />
    </div>
  )
}

function SectionHeading({
  eyebrow,
  title,
  children,
  center,
}: {
  eyebrow: string
  title: string
  children?: ReactNode
  center?: boolean
}) {
  return (
    <div
      className={cn('flex max-w-2xl flex-col gap-3', center && 'mx-auto items-center text-center')}
    >
      <p className="type-eyebrow text-primary">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {children ? (
        <p className="text-muted-foreground text-base text-pretty sm:text-lg">{children}</p>
      ) : null}
    </div>
  )
}

function Hero() {
  return (
    <section className="relative isolate -mx-4 -mt-8 overflow-hidden px-4 pt-16 sm:-mx-6 sm:-mt-10 sm:px-6 sm:pt-24">
      {/* Soft glow and a faded dot grid behind the headline. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-dotgrid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
        <div className="bg-primary/20 absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full blur-3xl" />
        <div className="bg-primary/10 absolute top-20 -right-32 size-80 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <Link
          to="/docs/ai"
          className="bg-background/70 hover:border-primary/40 group inline-flex items-center gap-2 rounded-full border py-1 pr-3 pl-1 text-sm backdrop-blur transition-colors"
        >
          <Badge className="rounded-full">New</Badge>
          <span className="text-muted-foreground group-hover:text-foreground transition-colors">
            Docs and a skill for AI coding agents
          </span>
          <ArrowRight className="text-muted-foreground size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl sm:leading-[1.05]">
          Clinical UI for React,{' '}
          <span className="from-primary to-foreground bg-gradient-to-r bg-clip-text text-transparent">
            built on shadcn/ui.
          </span>
        </h1>

        <p className="text-muted-foreground max-w-2xl text-lg text-pretty">
          Patient banners, ward lists, vital signs with reference ranges, forms and full app shells.
          Installed with the shadcn CLI, so the source lands in your project and you shape it to
          your clinic.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link to="/docs/installation">
              Get started
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-background/70 backdrop-blur">
            <Link to="/components">Browse components</Link>
          </Button>
        </div>

        <CodeBlock
          language="sh"
          code={`npx shadcn@latest add ${site.namespace}/vitals-card`}
          className="w-full max-w-md text-left"
        />
      </div>

      <dl className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-background/80 flex flex-col-reverse gap-1 p-5 backdrop-blur"
          >
            <dt className="text-muted-foreground text-sm">{stat.label}</dt>
            <dd className="text-3xl font-semibold tracking-tight">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Showcase() {
  return (
    <section className="flex min-w-0 flex-col gap-10">
      <SectionHeading eyebrow="Live preview" title="Real components, not screenshots." center>
        Every preview on this site is the registry source, rendered with fictional data. Click
        around.
      </SectionHeading>

      <Tabs defaultValue={showcase[0].id} className="min-w-0 gap-4">
        <TabsList className="mx-auto h-auto max-w-full flex-wrap justify-center">
          {showcase.map((item) => (
            <TabsTrigger key={item.id} value={item.id}>
              {item.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="bg-card min-w-0 overflow-hidden rounded-2xl border shadow-xl shadow-black/5">
          <div className="bg-muted/50 flex items-center gap-2 border-b px-4 py-2.5">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="bg-border size-2.5 rounded-full" />
              <span className="bg-border size-2.5 rounded-full" />
              <span className="bg-border size-2.5 rounded-full" />
            </span>
            <span className="text-muted-foreground mx-auto truncate font-mono text-xs">
              {site.url.replace('https://', '')}
            </span>
          </div>
          {showcase.map((item) => (
            <TabsContent key={item.id} value={item.id} className="bg-dotgrid min-w-0 p-3 sm:p-6">
              <item.demo />
            </TabsContent>
          ))}
        </div>
      </Tabs>
    </section>
  )
}

function Features() {
  return (
    <section className="flex flex-col gap-10">
      <SectionHeading eyebrow="Why MedKit" title="Built for the screens clinicians live in.">
        Opinionated where safety matters, out of your way everywhere else.
      </SectionHeading>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <li
            key={feature.title}
            className={cn(
              'bg-card group relative flex flex-col gap-3 overflow-hidden rounded-2xl border p-6 transition-colors',
              feature.link && 'hover:border-primary/40',
              feature.wide && 'lg:col-span-2',
              feature.npm && 'lg:col-span-3',
            )}
          >
            <span className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-xl">
              <feature.icon className="size-5" />
            </span>
            <h3 className="text-lg font-semibold tracking-tight">{feature.title}</h3>
            <p className="text-muted-foreground text-sm text-pretty">{feature.body}</p>
            {feature.wide ? (
              <CodeBlock
                language="sh"
                code={`npx shadcn@latest add ${site.namespace}/patient-banner ${site.namespace}/lab-result-table`}
                className="relative z-10 mt-2"
              />
            ) : null}
            {feature.npm ? (
              <CodeBlock
                language="sh"
                code={`npm install ${site.npmPackage}`}
                className="mt-2 lg:max-w-md"
              />
            ) : null}
            {feature.link ? (
              <Link
                to={feature.link.to}
                className="text-primary mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium after:absolute after:inset-0"
              >
                {feature.link.label}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  )
}

function Categories() {
  const groups = docsCategories
    .map((category) => ({
      ...category,
      items: pageItems.filter((item) => item.category === category.id),
    }))
    .filter((group) => group.items.length > 0)

  return (
    <section className="flex flex-col gap-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow="The registry" title="From the ward list to the billing desk." />
        <Button asChild variant="outline">
          <Link to="/components">
            All components
            <ArrowRight data-icon="inline-end" />
          </Link>
        </Button>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <li key={group.id} className="bg-card flex flex-col gap-4 rounded-2xl border p-5">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-semibold">{group.title}</h3>
              <span className="text-muted-foreground font-mono text-xs">{group.items.length}</span>
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {group.items.slice(0, 6).map((item) => (
                <li key={item.name}>
                  <Link
                    to="/components/$name"
                    params={{ name: item.name }}
                    className="bg-muted hover:bg-accent hover:text-foreground text-muted-foreground inline-flex rounded-md px-2 py-1 text-xs transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
              {group.items.length > 6 ? (
                <li className="text-muted-foreground px-1 py-1 text-xs">
                  +{group.items.length - 6} more
                </li>
              ) : null}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}

function StatusLanguage() {
  return (
    <section className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
      <SectionHeading eyebrow="Status language" title="Three colours, reserved for clinical state.">
        Brand colours never compete with a critical potassium. Every state also says what it is, in
        words.
      </SectionHeading>
      <ul className="flex flex-col gap-3">
        {statuses.map((status) => (
          <li
            key={status.name}
            className="bg-card relative flex items-center gap-4 overflow-hidden rounded-xl border p-4 pl-5"
          >
            <span aria-hidden="true" className={cn('absolute inset-y-0 left-0 w-1', status.bar)} />
            <Badge
              variant="outline"
              className={cn('w-20 justify-center border-transparent', status.badge)}
            >
              {status.name}
            </Badge>
            <p className="min-w-0 flex-1 text-sm">{status.note}</p>
            <code className="text-muted-foreground hidden font-mono text-xs sm:block">
              text-{status.token}
            </code>
          </li>
        ))}
      </ul>
    </section>
  )
}

function HowItWorks() {
  return (
    <section className="flex flex-col gap-10">
      <SectionHeading eyebrow="How it works" title="Yours after one command." center />
      <ol className="relative grid gap-8 sm:grid-cols-3">
        <span
          aria-hidden="true"
          className="via-border absolute top-5 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-transparent to-transparent sm:block"
        />
        {steps.map(([title, body], index) => (
          <li key={title} className="relative flex flex-col items-center gap-3 text-center">
            <span className="bg-background text-primary ring-primary/20 flex size-10 items-center justify-center rounded-full border font-mono text-sm font-semibold ring-4">
              {index + 1}
            </span>
            <h3 className="font-semibold">{title}</h3>
            <p className="text-muted-foreground max-w-xs text-sm">{body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function ClosingCta() {
  return (
    <section className="bg-primary text-primary-foreground relative isolate overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-primary-foreground/10 absolute -top-24 -left-24 size-72 rounded-full blur-3xl" />
        <div className="bg-primary-foreground/10 absolute -right-24 -bottom-24 size-72 rounded-full blur-3xl" />
      </div>
      <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        Ship the clinical screens, skip the rebuild.
      </h2>
      <p className="text-primary-foreground/80 mx-auto mt-4 max-w-xl text-pretty">
        {pageItems.length} documented components, each with tests, designs and a live demo.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg" variant="secondary">
          <Link to="/docs/installation">
            Get started
            <ArrowRight data-icon="inline-end" />
          </Link>
        </Button>
        <Button
          asChild
          size="lg"
          variant="ghost"
          className="hover:bg-primary-foreground/10 hover:text-primary-foreground"
        >
          <a href={site.github} target="_blank" rel="noreferrer">
            Star on GitHub
          </a>
        </Button>
      </div>
    </section>
  )
}
