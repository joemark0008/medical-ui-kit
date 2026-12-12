import { createFileRoute } from '@tanstack/react-router'
import { Logo } from '@/components/logo'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/docs/brand')({ component: Brand })

const roles = [
  {
    name: 'Canvas',
    token: 'background',
    hex: '#f7f6f3',
    text: 'text-foreground',
    note: 'Warm paper, never pure white.',
  },
  {
    name: 'Surface',
    token: 'card',
    hex: '#ffffff',
    text: 'text-foreground',
    note: 'Cards read as sheets on the canvas.',
  },
  {
    name: 'Ink',
    token: 'foreground',
    hex: '#16211f',
    text: 'text-background',
    note: 'All primary text.',
  },
  {
    name: 'Ink muted',
    token: 'muted-foreground',
    hex: '#5c6b68',
    text: 'text-background',
    note: 'Labels, units, secondary text.',
  },
  {
    name: 'Primary',
    token: 'primary',
    hex: '#0f766e',
    text: 'text-primary-foreground',
    note: 'The one accent: actions, links, focus.',
  },
  {
    name: 'Accent wash',
    token: 'accent',
    hex: '#e6f2ef',
    text: 'text-accent-foreground',
    note: 'Hover, active nav, selected rows.',
  },
  {
    name: 'Hairline',
    token: 'border',
    hex: '#dfe3e0',
    text: 'text-foreground',
    note: '1px structure. No card shadows.',
  },
]

const statuses = [
  {
    name: 'Normal',
    hex: '#1a7f4b',
    bg: 'bg-medkit-normal',
    soft: 'bg-medkit-normal-soft text-medkit-normal',
  },
  {
    name: 'Abnormal',
    hex: '#b7791f',
    bg: 'bg-medkit-abnormal',
    soft: 'bg-medkit-abnormal-soft text-medkit-abnormal',
  },
  {
    name: 'Critical',
    hex: '#c53030',
    bg: 'bg-medkit-critical',
    soft: 'bg-medkit-critical-soft text-medkit-critical',
  },
]

const type = [
  {
    name: 'Display',
    className: 'type-display',
    sample: 'Ward 3, morning round',
    spec: 'IBM Plex Sans 600 · 28–40px · -0.02em',
  },
  {
    name: 'Title',
    className: 'type-title',
    sample: 'Vital signs',
    spec: 'IBM Plex Sans 600 · 20px',
  },
  {
    name: 'Body',
    className: 'text-sm',
    sample: 'Known allergies: penicillin, latex. Last visit 30 Nov 2026.',
    spec: 'IBM Plex Sans 400 · 14px / 1.5',
  },
  {
    name: 'Label',
    className: 'text-muted-foreground text-xs font-medium',
    sample: 'Blood pressure',
    spec: 'IBM Plex Sans 500 · 12px · muted',
  },
  {
    name: 'Eyebrow',
    className: 'type-eyebrow',
    sample: 'Clinical data',
    spec: 'IBM Plex Sans 600 · 11px · uppercase · 0.08em',
  },
  {
    name: 'Identifier',
    className: 'font-mono text-sm',
    sample: 'MRN-00042 · 148/92 mmHg',
    spec: 'IBM Plex Mono 400 · 14px · tabular',
  },
]

function Section({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-5">
      <div>
        <p className="type-eyebrow">{eyebrow}</p>
        <h2 className="type-title mt-2">{title}</h2>
      </div>
      {children}
    </section>
  )
}

function Brand() {
  return (
    <article className="flex flex-col gap-14">
      <header className="flex flex-col gap-2">
        <p className="type-eyebrow">Docs</p>
        <h1 className="type-display">Brand</h1>
        <p className="text-muted-foreground max-w-prose">
          Calm clinical. One accent, hairlines, three status colours reserved for clinical state,
          and numbers as the heroes. The full spec lives in{' '}
          <code className="font-mono">DESIGN.md</code>.
        </p>
      </header>

      <Section eyebrow="Mark" title="A pulse on a teal tile.">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="bg-card flex flex-col items-center justify-center gap-4 rounded-xl border p-8">
            <Logo className="size-16" />
            <span className="text-muted-foreground font-mono text-xs">logo.svg</span>
          </div>
          <div className="bg-card flex flex-col items-center justify-center gap-4 rounded-xl border p-8">
            <div className="flex items-center gap-3">
              <Logo className="size-9" />
              <span className="text-2xl font-semibold tracking-tight">MedKit</span>
            </div>
            <span className="text-muted-foreground font-mono text-xs">wordmark.svg</span>
          </div>
          <div className="dark bg-background flex flex-col items-center justify-center gap-4 rounded-xl border p-8">
            <div className="flex items-center gap-3">
              <Logo className="size-9" />
              <span className="text-foreground text-2xl font-semibold tracking-tight">MedKit</span>
            </div>
            <span className="text-muted-foreground font-mono text-xs">on dark</span>
          </div>
        </div>
        <p className="text-muted-foreground max-w-prose text-sm">
          Keep the tile's radius at 22% of its size, and at least the tile's width of clear space
          around it. Don't recolour the tile, and don't put the mark on a status colour.
        </p>
      </Section>

      <Section eyebrow="Colour" title="Roles, not a palette.">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((role) => (
            <li
              key={role.token}
              className="bg-card flex flex-col overflow-hidden rounded-xl border"
            >
              <div
                className={cn('flex h-20 items-end p-3 text-2xl font-semibold', role.text)}
                style={{ backgroundColor: `var(--${role.token})` }}
              >
                Aa
              </div>
              <div className="flex flex-col gap-1 p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">{role.name}</span>
                  <code className="text-muted-foreground font-mono text-xs">{role.hex}</code>
                </div>
                <code className="text-muted-foreground font-mono text-xs">--{role.token}</code>
                <p className="text-muted-foreground text-sm">{role.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Status" title="Three colours, always with words.">
        <ul className="grid gap-3 sm:grid-cols-3">
          {statuses.map((status) => (
            <li key={status.name} className="bg-card flex flex-col gap-3 rounded-xl border p-4">
              <div className="flex items-center gap-3">
                <span className={cn('size-8 rounded-lg', status.bg)} />
                <div className="flex flex-col">
                  <span className="font-semibold">{status.name}</span>
                  <code className="text-muted-foreground font-mono text-xs">{status.hex}</code>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge
                  variant="outline"
                  className={cn('border-transparent font-semibold', status.soft)}
                >
                  {status.name === 'Normal'
                    ? 'Normal'
                    : status.name === 'Abnormal'
                      ? 'High'
                      : 'Critical high'}
                </Badge>
              </div>
            </li>
          ))}
        </ul>
        <p className="text-muted-foreground max-w-prose text-sm">
          Red means critical state or a destructive action and nothing else. Status never colours a
          button or a heading.
        </p>
      </Section>

      <Section eyebrow="Type" title="IBM Plex, tabular everywhere.">
        <div className="bg-card overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <tbody>
              {type.map((row) => (
                <tr key={row.name} className="border-b last:border-b-0">
                  <td className="text-muted-foreground w-28 px-4 py-3 align-top text-xs font-medium">
                    {row.name}
                  </td>
                  <td className="px-4 py-3">
                    <div className={row.className}>{row.sample}</div>
                  </td>
                  <td className="text-muted-foreground hidden px-4 py-3 text-right font-mono text-xs whitespace-nowrap sm:table-cell">
                    {row.spec}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section eyebrow="Controls" title="32px, 6px radius, one accent.">
        <div className="bg-card flex flex-wrap items-center gap-3 rounded-xl border p-4">
          <Button>Record vitals</Button>
          <Button variant="outline">Open chart</Button>
          <Button variant="secondary">Discharge</Button>
          <Button variant="ghost">Cancel</Button>
          <Button variant="destructive">Delete note</Button>
          <Button size="sm">Small</Button>
          <Badge>Admitted</Badge>
          <Badge variant="secondary">Active</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Penicillin</Badge>
        </div>
      </Section>

      <Section eyebrow="Rules" title="Do and don't.">
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            ['Do', 'Keep one accent. Teal for actions, hairlines for structure.'],
            ["Don't", 'Introduce blue, purple or gradients.'],
            ['Do', 'Pair every colour-coded state with words or an icon.'],
            ["Don't", 'Rely on colour alone, or use red for anything but critical.'],
            ['Do', 'Use tabular numerals and monospace identifiers.'],
            ["Don't", 'Put drop shadows on cards, or bold (700+) display type.'],
          ].map(([kind, text]) => (
            <li key={text} className="bg-card flex gap-3 rounded-xl border p-4">
              <Badge
                variant="outline"
                className={cn(
                  'shrink-0 border-transparent font-semibold',
                  kind === 'Do'
                    ? 'bg-medkit-normal-soft text-medkit-normal'
                    : 'bg-medkit-critical-soft text-medkit-critical',
                )}
              >
                {kind}
              </Badge>
              <p className="text-sm">{text}</p>
            </li>
          ))}
        </ul>
      </Section>
    </article>
  )
}
