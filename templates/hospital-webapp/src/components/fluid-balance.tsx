import {
  useId,
  useState,
  type ComponentProps,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  dayKey,
  fluidDirectionLabel,
  fluidDirectionOf,
  fluidKindDirection,
  fluidKindLabel,
  fluidsByKind,
  formatDate,
  formatDateTime,
  formatMl,
  formatTime,
  minutesSinceMidnight,
  summarizeFluids,
  toDate,
  type DateInput,
  type FluidDirection,
  type FluidEntry,
  type FluidKind,
  type FluidSummary,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the ward's voice or language.
 */
export const fluidBalanceLabel = {
  title: 'Fluid balance',
  time: 'Time',
  direction: 'Direction',
  kind: 'Kind',
  volume: 'Volume (mL)',
  recordedBy: 'Recorded by',
  note: 'Note',
  intakeTotal: 'Intake total',
  outputTotal: 'Output total',
  balance: 'Balance',
  subtotal: 'subtotal',
  positive: 'positive',
  negative: 'negative',
  even: 'even',
  byKind: 'By kind',
  entries: 'Entries',
  empty: 'No intake or output recorded',
  allEntries: 'All entries',
  shift: 'Shift',
  shiftNames: ['Day', 'Night'] as readonly string[],
  add: 'Add entry',
  addTime: 'Time',
  addDirection: 'Direction',
  addKind: 'Kind',
  addLabel: 'Describe the fluid',
  addVolume: 'Volume (mL)',
  addNote: 'Note',
  addSubmit: 'Add',
} as const

/** Validation messages of the add form. */
export const fluidBalanceError = {
  at: 'Enter the time.',
  volumeMl: 'Enter a volume above 0 mL.',
  label: 'Say what the fluid was.',
} as const

/** Word for the sign of a balance: positive (more in than out), negative, or even. */
export function balanceWord(balanceMl: number): string {
  if (balanceMl > 0) return fluidBalanceLabel.positive
  if (balanceMl < 0) return fluidBalanceLabel.negative
  return fluidBalanceLabel.even
}

/**
 * Looks of the chart. A variant changes surfaces, rules and spacing only; columns, words
 * and behaviour are the same in every one. To add a look, add a key here and in `rowVariant`.
 */
export const fluidBalanceVariants = cva('flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card, the house default. */
      default: 'bg-card text-card-foreground overflow-hidden rounded-xl border',
      /** No frame or background: for a sheet or page section that is already framed. */
      plain: '',
      /** Framed, with alternate rows tinted for long charts. */
      striped: 'bg-card text-card-foreground overflow-hidden rounded-xl border',
    },
    /** Tighter rows, smaller type, no note column. */
    dense: {
      true: 'gap-2 text-xs [&_td]:py-1 [&_th]:h-8',
      false: 'gap-3',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type FluidBalanceVariant = NonNullable<VariantProps<typeof fluidBalanceVariants>['variant']>

const rowVariant: Record<FluidBalanceVariant, string> = {
  default: '',
  plain: '',
  striped: 'even:bg-muted/40',
}

const paddingOf: Record<FluidBalanceVariant, string> = {
  default: 'p-4',
  plain: '',
  striped: 'p-4',
}

/** One group of rows: a shift (or the whole period) with its own totals. */
export interface FluidGroup {
  key: string
  label: string
  entries: FluidEntry[]
  summary: FluidSummary
}

function parseClock(value: string): number {
  const [h = '0', m = '0'] = value.split(':')
  return Number(h) * 60 + Number(m)
}

/** Entries within the period, in time order. Bounds are inclusive at the start, exclusive at the end. */
export function entriesInPeriod(
  entries: readonly FluidEntry[],
  periodStart?: DateInput,
  periodEnd?: DateInput,
): FluidEntry[] {
  const start = periodStart ? toDate(periodStart).getTime() : -Infinity
  const end = periodEnd ? toDate(periodEnd).getTime() : Infinity
  return entries
    .filter((entry) => {
      const t = toDate(entry.at).getTime()
      return t >= start && t < end
    })
    .sort((a, b) => toDate(a.at).getTime() - toDate(b.at).getTime())
}

/**
 * Groups entries by shift. `shifts` holds the boundaries as HH:MM in `timeZone`, in order of
 * the day; the last shift wraps past midnight and is keyed to the day it started. Each group
 * reads "Day 07:00–19:00, 12 Dec 2026".
 */
export function groupByShift(
  entries: readonly FluidEntry[],
  shifts: readonly string[],
  timeZone?: string,
  names: readonly string[] = fluidBalanceLabel.shiftNames,
): FluidGroup[] {
  const bounds = shifts.map(parseClock)
  const groups = new Map<string, FluidGroup>()
  for (const entry of entriesInPeriod(entries)) {
    const minutes = minutesSinceMidnight(entry.at, timeZone)
    let index = bounds.findIndex((b, i) => {
      const next = bounds[i + 1]
      return next === undefined ? minutes >= b : minutes >= b && minutes < next
    })
    let date = dayKey(entry.at, timeZone)
    if (index === -1) {
      // before the first boundary: the wrapping shift that started the day before
      index = bounds.length - 1
      const previous = toDate(`${date}T12:00:00Z`)
      previous.setUTCDate(previous.getUTCDate() - 1)
      date = previous.toISOString().slice(0, 10)
    }
    const key = `${date}:${index}`
    const existing = groups.get(key)
    if (existing) {
      existing.entries.push(entry)
    } else {
      const name = names[index] ?? `${fluidBalanceLabel.shift} ${index + 1}`
      const from = shifts[index]!
      const to = shifts[(index + 1) % shifts.length]!
      groups.set(key, {
        key,
        label: `${name} ${from}–${to}, ${formatDate(date)}`,
        entries: [entry],
        summary: { intakeMl: 0, outputMl: 0, balanceMl: 0 },
      })
    }
  }
  return Array.from(groups.values()).map((group) => ({
    ...group,
    summary: summarizeFluids(group.entries),
  }))
}

export interface FluidBalanceProps
  extends
    Omit<ComponentProps<'section'>, 'title' | 'onSelect'>,
    VariantProps<typeof fluidBalanceVariants> {
  entries: FluidEntry[]
  /** Entries before it are ignored. */
  periodStart?: DateInput
  /** Entries at or after it are ignored. */
  periodEnd?: DateInput
  timeZone?: string
  locale?: string
  /** `shift` groups the rows by the `shifts` boundaries with a subtotal per group. */
  groupBy?: 'none' | 'shift'
  /** Shift boundaries as HH:MM in `timeZone`; the last one wraps past midnight. */
  shifts?: readonly string[]
  /** Names of the shifts, in the order of `shifts`. */
  shiftNames?: readonly string[]
  /** Shows the add form; receives the new entry once it is valid. */
  onAdd?: (entry: FluidEntry) => void
  /** Rows become selectable (click, Enter or Space). */
  onSelect?: (entry: FluidEntry) => void
  /** Totals per kind under the table (default true). */
  showTotalsByKind?: boolean
  title?: ReactNode
  actions?: ReactNode
  /** Reference time for the add form's default time; defaults to now. */
  now?: Date
  loading?: boolean
  emptyMessage?: ReactNode
}

/** "12 Dec 2026, 07:00 – 13 Dec 2026, 07:00", from the period or the first and last entries. */
export function periodText(
  entries: FluidEntry[],
  periodStart: DateInput | undefined,
  periodEnd: DateInput | undefined,
  locale: string,
  timeZone?: string,
): string | null {
  const from = periodStart ?? entries[0]?.at
  const to = periodEnd ?? entries[entries.length - 1]?.at
  if (!from || !to) return null
  return `${formatDateTime(from, locale, timeZone)} – ${formatDateTime(to, locale, timeZone)}`
}

/**
 * Intake and output chart: every recorded volume in time order, optionally grouped by shift
 * with subtotals, the intake, output and balance totals, totals per kind and an inline form
 * to add an entry. The balance is intake minus output, a number with a sign and a word.
 */
export function FluidBalance({
  entries,
  periodStart,
  periodEnd,
  timeZone,
  locale = 'en-GB',
  groupBy = 'none',
  shifts = ['07:00', '19:00'],
  shiftNames = fluidBalanceLabel.shiftNames,
  onAdd,
  onSelect,
  showTotalsByKind = true,
  title = fluidBalanceLabel.title,
  actions,
  now,
  loading = false,
  emptyMessage = fluidBalanceLabel.empty,
  variant,
  dense,
  className,
  ...props
}: FluidBalanceProps) {
  const id = useId()
  const look: FluidBalanceVariant = variant ?? 'default'
  const isDense = dense ?? false
  const rootClass = cn(fluidBalanceVariants({ variant: look, dense: isDense }), className)
  const pad = paddingOf[look]

  const inPeriod = entriesInPeriod(entries, periodStart, periodEnd)
  const summary = summarizeFluids(inPeriod)
  const groups: FluidGroup[] =
    groupBy === 'shift'
      ? groupByShift(inPeriod, shifts, timeZone, shiftNames)
      : [{ key: 'all', label: fluidBalanceLabel.allEntries, entries: inPeriod, summary }]
  const byKind = fluidsByKind(inPeriod)
  const period = periodText(inPeriod, periodStart, periodEnd, locale, timeZone)
  const columns = isDense ? 5 : 6

  if (loading) {
    return (
      <section
        data-slot="fluid-balance"
        data-variant={look}
        data-dense={isDense || undefined}
        aria-busy="true"
        aria-label={typeof title === 'string' ? `Loading ${title}` : 'Loading'}
        className={cn(rootClass, pad)}
        {...props}
      >
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-32 w-full" />
      </section>
    )
  }

  return (
    <section
      data-slot="fluid-balance"
      data-variant={look}
      data-dense={isDense || undefined}
      data-balance={balanceWord(summary.balanceMl)}
      aria-labelledby={`${id}-title`}
      className={rootClass}
      {...props}
    >
      <header className={cn('flex min-w-0 items-start justify-between gap-3', pad, pad && 'pb-0')}>
        <div className="flex min-w-0 flex-col gap-0.5">
          <h3
            id={`${id}-title`}
            className={cn('leading-tight font-semibold', isDense ? 'text-sm' : 'text-base')}
          >
            {title}
          </h3>
          {period ? (
            <p data-slot="fluid-balance-period" className="text-muted-foreground text-xs">
              {period}
            </p>
          ) : null}
        </div>
        {actions ? <div className="flex shrink-0 items-center gap-1">{actions}</div> : null}
      </header>

      <dl
        data-slot="fluid-balance-summary"
        className={cn('grid grid-cols-3 gap-3', pad, pad && 'py-0')}
      >
        <SummaryItem
          label={fluidBalanceLabel.intakeTotal}
          value={formatMl(summary.intakeMl, false, locale)}
        />
        <SummaryItem
          label={fluidBalanceLabel.outputTotal}
          value={formatMl(summary.outputMl, false, locale)}
        />
        <SummaryItem
          label={fluidBalanceLabel.balance}
          value={formatMl(summary.balanceMl, true, locale)}
          word={balanceWord(summary.balanceMl)}
        />
      </dl>

      {inPeriod.length === 0 ? (
        <p data-slot="fluid-balance-empty" className={cn('text-muted-foreground text-sm', pad)}>
          {emptyMessage}
        </p>
      ) : (
        <div className={cn('overflow-x-auto', look === 'plain' && 'rounded-lg border')}>
          <Table data-slot="fluid-balance-table">
            <TableCaption className="sr-only">
              {typeof title === 'string' ? title : fluidBalanceLabel.title}
              {period ? `, ${period}` : ''}. {fluidBalanceLabel.balance}{' '}
              {formatMl(summary.balanceMl, true, locale)}, {balanceWord(summary.balanceMl)}.
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>{fluidBalanceLabel.time}</TableHead>
                <TableHead>{fluidBalanceLabel.direction}</TableHead>
                <TableHead>{fluidBalanceLabel.kind}</TableHead>
                <TableHead className="text-right">{fluidBalanceLabel.volume}</TableHead>
                <TableHead>{fluidBalanceLabel.recordedBy}</TableHead>
                {!isDense ? <TableHead>{fluidBalanceLabel.note}</TableHead> : null}
              </TableRow>
            </TableHeader>
            {groups.map((group) => (
              <TableBody key={group.key} data-slot="fluid-balance-group">
                {groupBy === 'shift' ? (
                  <TableRow className="bg-muted/40 hover:bg-muted/40">
                    <TableHead scope="rowgroup" colSpan={columns} className="h-8 font-medium">
                      {group.label}
                    </TableHead>
                  </TableRow>
                ) : null}
                {group.entries.map((entry, index) => (
                  <EntryRow
                    key={entry.id ?? `${group.key}-${index}`}
                    entry={entry}
                    look={look}
                    dense={isDense}
                    locale={locale}
                    timeZone={timeZone}
                    onSelect={onSelect}
                  />
                ))}
                {groupBy === 'shift' ? (
                  <TableRow data-slot="fluid-balance-subtotal" className="text-muted-foreground">
                    <TableCell colSpan={columns} className="py-1.5 text-xs">
                      <span className="font-medium">{group.label.split(',')[0]}</span>{' '}
                      {fluidBalanceLabel.subtotal}: {fluidBalanceLabel.intakeTotal.toLowerCase()}{' '}
                      <span className="font-mono tabular-nums">
                        {formatMl(group.summary.intakeMl, false, locale)}
                      </span>
                      , {fluidBalanceLabel.outputTotal.toLowerCase()}{' '}
                      <span className="font-mono tabular-nums">
                        {formatMl(group.summary.outputMl, false, locale)}
                      </span>
                      , {fluidBalanceLabel.balance.toLowerCase()}{' '}
                      <span className="font-mono tabular-nums">
                        {formatMl(group.summary.balanceMl, true, locale)}
                      </span>{' '}
                      ({balanceWord(group.summary.balanceMl)})
                    </TableCell>
                  </TableRow>
                ) : null}
              </TableBody>
            ))}
            <TableFooter data-slot="fluid-balance-totals">
              <TotalRow
                label={fluidBalanceLabel.intakeTotal}
                value={formatMl(summary.intakeMl, false, locale)}
                columns={columns}
              />
              <TotalRow
                label={fluidBalanceLabel.outputTotal}
                value={formatMl(summary.outputMl, false, locale)}
                columns={columns}
              />
              <TotalRow
                label={fluidBalanceLabel.balance}
                value={formatMl(summary.balanceMl, true, locale)}
                word={balanceWord(summary.balanceMl)}
                columns={columns}
              />
            </TableFooter>
          </Table>
        </div>
      )}

      {showTotalsByKind && byKind.length > 0 ? (
        <div className={cn(pad, pad && 'pt-0')}>
          <Table data-slot="fluid-balance-by-kind" className="w-auto min-w-64 text-xs">
            <TableCaption className="text-foreground caption-top mb-1 text-left text-xs font-medium">
              {fluidBalanceLabel.byKind}
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="h-7">{fluidBalanceLabel.kind}</TableHead>
                <TableHead className="h-7">{fluidBalanceLabel.direction}</TableHead>
                <TableHead className="h-7 text-right">{fluidBalanceLabel.entries}</TableHead>
                <TableHead className="h-7 text-right">{fluidBalanceLabel.volume}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {byKind.map((total) => (
                <TableRow key={total.kind} data-direction={total.direction}>
                  <TableCell className="py-1">{total.label}</TableCell>
                  <TableCell className="text-muted-foreground py-1">
                    {fluidDirectionLabel[total.direction]}
                  </TableCell>
                  <TableCell className="py-1 text-right tabular-nums">{total.count}</TableCell>
                  <TableCell className="py-1 text-right font-mono tabular-nums">
                    {formatMl(total.volumeMl, false, locale)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : null}

      {onAdd ? (
        <FluidEntryForm
          onAdd={onAdd}
          now={now}
          dense={isDense}
          className={cn(pad, pad && 'pt-0')}
        />
      ) : null}
    </section>
  )
}

function SummaryItem({ label, value, word }: { label: string; value: string; word?: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-0.5">
      <dt className="text-muted-foreground truncate text-xs">{label}</dt>
      <dd className="flex flex-wrap items-baseline gap-x-1.5">
        <span className="font-mono text-sm font-medium tabular-nums">{value}</span>
        {word ? <span className="text-muted-foreground text-xs">{word}</span> : null}
      </dd>
    </div>
  )
}

function TotalRow({
  label,
  value,
  word,
  columns,
}: {
  label: string
  value: string
  word?: string
  columns: number
}) {
  return (
    <TableRow data-slot="fluid-balance-total" data-balance={word}>
      <TableHead scope="row" colSpan={3} className="h-9 font-medium">
        {label}
      </TableHead>
      <TableCell className="text-right font-mono font-medium tabular-nums">{value}</TableCell>
      <TableCell colSpan={columns - 4} className="text-muted-foreground font-normal">
        {word}
      </TableCell>
    </TableRow>
  )
}

interface EntryRowProps {
  entry: FluidEntry
  look: FluidBalanceVariant
  dense: boolean
  locale: string
  timeZone?: string
  onSelect?: (entry: FluidEntry) => void
}

function EntryRow({ entry, look, dense, locale, timeZone, onSelect }: EntryRowProps) {
  const direction = fluidDirectionOf(entry)
  const Icon = direction === 'intake' ? ArrowDown : ArrowUp
  const kindWord =
    entry.label ?? (fluidKindLabel as Record<string, string | undefined>)[entry.kind] ?? entry.kind

  function keyDown(event: KeyboardEvent<HTMLTableRowElement>) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(entry)
    }
  }

  return (
    <TableRow
      data-slot="fluid-balance-row"
      data-direction={direction}
      tabIndex={onSelect ? 0 : undefined}
      onClick={onSelect ? () => onSelect(entry) : undefined}
      onKeyDown={onSelect ? keyDown : undefined}
      className={cn(
        rowVariant[look],
        onSelect && 'focus-visible:bg-muted/50 cursor-pointer outline-none',
      )}
    >
      <TableCell className="font-mono tabular-nums">
        <time dateTime={toDate(entry.at).toISOString()}>
          {formatTime(entry.at, locale, timeZone)}
        </time>
      </TableCell>
      <TableCell>
        <span className="inline-flex items-center gap-1">
          <Icon aria-hidden="true" className="text-muted-foreground size-3.5" />
          {fluidDirectionLabel[direction]}
        </span>
      </TableCell>
      <TableCell>
        <span className="flex flex-wrap items-baseline gap-x-1.5">
          <span>{kindWord}</span>
          {entry.route ? (
            <span className="text-muted-foreground text-xs">{entry.route}</span>
          ) : null}
        </span>
      </TableCell>
      <TableCell className="text-right font-mono tabular-nums">
        {formatMl(entry.volumeMl, false, locale)}
      </TableCell>
      <TableCell className="text-muted-foreground">{entry.recordedBy ?? '—'}</TableCell>
      {!dense ? <TableCell className="text-muted-foreground">{entry.note ?? ''}</TableCell> : null}
    </TableRow>
  )
}

/* Add form */

const kindsOf: Record<FluidDirection, FluidKind[]> = {
  intake: (Object.keys(fluidKindDirection) as FluidKind[]).filter(
    (kind) => fluidKindDirection[kind] === 'intake',
  ),
  output: (Object.keys(fluidKindDirection) as FluidKind[]).filter(
    (kind) => fluidKindDirection[kind] === 'output',
  ),
}

const otherKind: Record<FluidDirection, FluidKind> = {
  intake: 'other-intake',
  output: 'other-output',
}

/** `YYYY-MM-DDTHH:MM` of a date in local time, the value of a datetime-local input. */
function localInputValue(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

interface FormValues {
  at: string
  direction: FluidDirection
  kind: FluidKind
  label: string
  volumeMl: string
  note: string
}

type FormErrors = Partial<Record<'at' | 'volumeMl' | 'label', string>>

export function validateFluidEntry(
  values: Pick<FormValues, 'at' | 'kind' | 'label' | 'volumeMl'>,
): FormErrors {
  const errors: FormErrors = {}
  if (!values.at || Number.isNaN(new Date(values.at).getTime())) errors.at = fluidBalanceError.at
  const volume = Number(values.volumeMl)
  if (!values.volumeMl.trim() || !Number.isFinite(volume) || volume <= 0) {
    errors.volumeMl = fluidBalanceError.volumeMl
  }
  if ((values.kind === 'other-intake' || values.kind === 'other-output') && !values.label.trim()) {
    errors.label = fluidBalanceError.label
  }
  return errors
}

/** The inline add form of the chart; renders when `onAdd` is set. */
export function FluidEntryForm({
  onAdd,
  now,
  dense,
  className,
}: {
  onAdd: (entry: FluidEntry) => void
  now?: Date
  dense: boolean
  className?: string
}) {
  const id = useId()
  const fresh = (): FormValues => ({
    at: localInputValue(now ?? new Date()),
    direction: 'intake',
    kind: 'oral',
    label: '',
    volumeMl: '',
    note: '',
  })
  const [values, setValues] = useState<FormValues>(fresh)
  const [errors, setErrors] = useState<FormErrors>({})
  const set = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }))
    if (key in errors) setErrors((current) => ({ ...current, [key]: undefined }))
  }
  const isOther = values.kind === otherKind[values.direction]

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validateFluidEntry(values)
    setErrors(found)
    if (found.at || found.volumeMl || found.label) return
    onAdd({
      at: new Date(values.at).toISOString(),
      kind: values.kind,
      direction: values.direction,
      label: values.label.trim() || undefined,
      volumeMl: Number(values.volumeMl),
      note: values.note.trim() || undefined,
    })
    setValues((current) => ({
      ...fresh(),
      direction: current.direction,
      kind: current.kind,
    }))
  }

  const invalid = (key: keyof FormErrors) => ({
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `${id}-${key}-error` : undefined,
  })

  return (
    <form
      data-slot="fluid-balance-form"
      noValidate
      aria-label={fluidBalanceLabel.add}
      onSubmit={submit}
      className={cn('flex flex-col gap-3 border-t pt-3', className)}
    >
      <p className={cn('font-medium', dense ? 'text-xs' : 'text-sm')}>{fluidBalanceLabel.add}</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Field data-invalid={Boolean(errors.at)}>
          <FieldLabel htmlFor={`${id}-at`}>{fluidBalanceLabel.addTime}</FieldLabel>
          <Input
            id={`${id}-at`}
            type="datetime-local"
            required
            value={values.at}
            onChange={(event) => set('at', event.target.value)}
            {...invalid('at')}
          />
          <FieldError id={`${id}-at-error`}>{errors.at}</FieldError>
        </Field>
        <FieldSet>
          <FieldLegend variant="label">{fluidBalanceLabel.addDirection}</FieldLegend>
          <RadioGroup
            value={values.direction}
            onValueChange={(value) => {
              const direction = value as FluidDirection
              setValues((current) => ({ ...current, direction, kind: kindsOf[direction][0]! }))
            }}
            className="flex flex-wrap gap-4"
          >
            {(Object.keys(fluidDirectionLabel) as FluidDirection[]).map((direction) => (
              <Field key={direction} orientation="horizontal" className="w-auto items-center">
                <RadioGroupItem id={`${id}-direction-${direction}`} value={direction} />
                <FieldLabel htmlFor={`${id}-direction-${direction}`} className="font-normal">
                  {fluidDirectionLabel[direction]}
                </FieldLabel>
              </Field>
            ))}
          </RadioGroup>
        </FieldSet>
        <Field>
          <FieldLabel htmlFor={`${id}-kind`}>{fluidBalanceLabel.addKind}</FieldLabel>
          <Select value={values.kind} onValueChange={(value) => set('kind', value as FluidKind)}>
            <SelectTrigger id={`${id}-kind`} className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {kindsOf[values.direction].map((kind) => (
                <SelectItem key={kind} value={kind}>
                  {fluidKindLabel[kind]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field data-invalid={Boolean(errors.volumeMl)}>
          <FieldLabel htmlFor={`${id}-volume`}>{fluidBalanceLabel.addVolume}</FieldLabel>
          <Input
            id={`${id}-volume`}
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            required
            value={values.volumeMl}
            onChange={(event) => set('volumeMl', event.target.value)}
            {...invalid('volumeMl')}
          />
          <FieldError id={`${id}-volumeMl-error`}>{errors.volumeMl}</FieldError>
        </Field>
        {isOther ? (
          <Field data-invalid={Boolean(errors.label)}>
            <FieldLabel htmlFor={`${id}-label`}>{fluidBalanceLabel.addLabel}</FieldLabel>
            <Input
              id={`${id}-label`}
              required
              value={values.label}
              onChange={(event) => set('label', event.target.value)}
              {...invalid('label')}
            />
            <FieldError id={`${id}-label-error`}>{errors.label}</FieldError>
          </Field>
        ) : null}
        <Field className={isOther ? undefined : 'sm:col-span-2 lg:col-span-3'}>
          <FieldLabel htmlFor={`${id}-note`}>{fluidBalanceLabel.addNote}</FieldLabel>
          <Input
            id={`${id}-note`}
            value={values.note}
            onChange={(event) => set('note', event.target.value)}
          />
        </Field>
        <div className="flex items-end">
          <Button type="submit" size={dense ? 'sm' : 'default'}>
            {fluidBalanceLabel.addSubmit}
          </Button>
        </div>
      </div>
    </form>
  )
}
