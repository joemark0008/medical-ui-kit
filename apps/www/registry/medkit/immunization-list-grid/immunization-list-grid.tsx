import { useId, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CircleAlert, CircleCheck } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  immunizationDetails,
  immunizationDoseCount,
  immunizationStatusIcon,
  immunizationStatusTone,
  immunizationSummaryText,
  noneMessage,
  unknownMessage,
  type ImmunizationListStatus,
} from '@/components/immunization-list'
import {
  formatDate,
  groupImmunizations,
  immunizationDate,
  immunizationStatusLabel,
  type DateInput,
  type Immunization,
  type ImmunizationStatus,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Immunization List, grid design: the same `Immunization[]` as `immunization-list`, laid out
 * like a printed vaccination card. One row per vaccine, one column per dose ("Dose 1", "Dose 2",
 * ...) and a "Booster" column when any dose is labelled a booster. A cell holds the date given,
 * or the record's own word (Due, Overdue, Refused, ...) with its date. The grid never decides
 * that a dose is overdue: the status is the record's.
 */

/**
 * Looks of the grid. A variant changes the frame and the rules only: rows, columns, words and
 * behaviour are the same in every one. The root carries `data-variant` and `data-dense`. To add
 * a look, add a key here.
 */
export const immunizationListGridVariants = cva('gap-3', {
  variants: {
    variant: {
      /** Framed card with ruled rows, the house default. */
      default: '',
      /** No frame, no surface: for a sheet, a print view or a page section. */
      plain: 'bg-transparent shadow-none ring-0',
      /** Every cell ruled and a muted header row, like the printed card a clinic hands out. */
      ledger: '[&_td]:border [&_th]:border [&_thead_tr]:bg-muted/60',
    },
    /** Tighter cells and no frame; lot and note move to the cell's tooltip. */
    dense: {
      true: 'gap-1 rounded-none bg-transparent py-0 shadow-none ring-0 [--card-spacing:--spacing(2)]',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type ImmunizationListGridVariant = NonNullable<
  VariantProps<typeof immunizationListGridVariants>['variant']
>

/** Heading of the extra column for doses labelled "Booster". Edit to match your card. */
export const immunizationGridBoosterLabel = 'Booster'

/** One vaccine row of the grid: the doses placed in their columns. */
export interface ImmunizationGridRow {
  vaccine: string
  /** Given doses and the series size, as in the list's heading ("2 of 3"). */
  given: number
  of?: number
  /** Index 0 is "Dose 1". A column may hold more than one entry; empty columns are `[]`. */
  doses: Immunization[][]
  /** Entries for the booster column. */
  boosters: Immunization[]
}

export interface ImmunizationGrid {
  /** Number of "Dose N" columns. */
  doseColumns: number
  /** Whether the booster column is shown. */
  hasBooster: boolean
  rows: ImmunizationGridRow[]
}

const isBooster = (entry: Immunization) =>
  !entry.series && entry.doseLabel !== undefined && /booster/i.test(entry.doseLabel)

/**
 * Places each dose in a column. A dose with a series goes to "Dose <series.dose>"; a dose
 * labelled "Booster" (without a series) goes to the booster column; any other dose fills the
 * first free dose column of its vaccine, oldest first. Vaccines keep the list's order (first
 * appearance). There are at least `minColumns` dose columns and at least the largest series size.
 */
export function immunizationGrid(immunizations: Immunization[], minColumns = 1): ImmunizationGrid {
  let doseColumns = Math.max(1, minColumns)
  let hasBooster = false
  const rows = groupImmunizations(immunizations).map((group) => {
    const slots: Immunization[][] = []
    const boosters: Immunization[] = []
    const free: Immunization[] = []
    for (const entry of group.entries) {
      if (entry.series && entry.series.dose >= 1) {
        const index = Math.floor(entry.series.dose) - 1
        ;(slots[index] ??= []).push(entry)
      } else if (isBooster(entry)) boosters.push(entry)
      else free.push(entry)
    }
    for (const entry of free) {
      let index = 0
      while (slots[index]?.length) index += 1
      slots[index] = [entry]
    }
    doseColumns = Math.max(doseColumns, slots.length, group.of ?? 0)
    if (boosters.length) hasBooster = true
    return { vaccine: group.vaccine, given: group.given, of: group.of, doses: slots, boosters }
  })
  for (const row of rows)
    row.doses = Array.from({ length: doseColumns }, (_, i) => row.doses[i] ?? [])
  return { doseColumns, hasBooster, rows }
}

/** "Given 1 Dec 2023", "Overdue, due 10 May 2024", "Refused 5 Oct 2026": a cell entry in words. */
export function immunizationGridCellText(entry: Immunization): string {
  const status: ImmunizationStatus = entry.status ?? 'given'
  const word = immunizationStatusLabel[status]
  const pending = status === 'due' || status === 'overdue'
  const date = pending
    ? immunizationDate({ date: entry.dueDate })
    : immunizationDate({ date: entry.date })
  if (!date) return word
  if (status === 'due') return `Due ${formatDate(date)}`
  if (status === 'overdue') return `Overdue, due ${formatDate(date)}`
  return `${word} ${formatDate(date)}`
}

export interface ImmunizationListGridProps
  extends
    Omit<ComponentProps<typeof Card>, 'title' | 'onSelect'>,
    VariantProps<typeof immunizationListGridVariants> {
  immunizations: Immunization[]
  /** Defaults to `known` when there are entries, otherwise `unknown` (never `none`). */
  status?: ImmunizationListStatus
  /** Show at least this many "Dose N" columns (a blank card). Default 1. */
  minColumns?: number
  /** When given, each dose in a cell is a button that reports it. */
  onSelect?: (immunization: Immunization) => void
  /** Card title. Defaults to "Immunizations". */
  title?: ReactNode
  /** Rendered at the end of the header. */
  actions?: ReactNode
  loading?: boolean
  loadingRows?: number
  /** When the "no immunizations recorded" statement was recorded, and by whom. */
  recordedAt?: DateInput
  recordedBy?: string
}

export function ImmunizationListGrid({
  immunizations,
  status,
  minColumns = 1,
  onSelect,
  title,
  actions,
  loading = false,
  loadingRows = 3,
  recordedAt,
  recordedBy,
  variant,
  dense,
  className,
  ...props
}: ImmunizationListGridProps) {
  const titleId = useId()
  const look: ImmunizationListGridVariant = variant ?? 'default'
  const isDense = dense ?? false
  const resolved: ImmunizationListStatus =
    status ?? (immunizations.length > 0 ? 'known' : 'unknown')
  const showGrid = !loading && resolved === 'known' && immunizations.length > 0
  const grid = showGrid ? immunizationGrid(immunizations, minColumns) : null
  const summary = showGrid ? immunizationSummaryText(immunizations) : ''
  const pad = isDense ? 'px-(--card-spacing) py-1.5' : 'px-(--card-spacing) py-2.5'
  const cellPad = isDense ? 'px-2 py-1' : 'px-3 py-2'

  const columns = grid
    ? [
        ...Array.from({ length: grid.doseColumns }, (_, i) => `Dose ${i + 1}`),
        ...(grid.hasBooster ? [immunizationGridBoosterLabel] : []),
      ]
    : []

  const statement = loading ? null : resolved === 'none' ? (
    <p
      data-slot="immunization-status-statement"
      data-status="none"
      className={cn('flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm', pad)}
    >
      <CircleCheck aria-hidden="true" className="text-muted-foreground size-4 shrink-0" />
      <span className="font-medium">{noneMessage}</span>
      {recordedAt || recordedBy ? (
        <span className="text-muted-foreground text-xs">
          {[
            'Recorded',
            recordedAt ? formatDate(recordedAt) : null,
            recordedBy ? `by ${recordedBy}` : null,
          ]
            .filter(Boolean)
            .join(' ')}
        </span>
      ) : null}
    </p>
  ) : !showGrid ? (
    <p
      data-slot="immunization-status-statement"
      data-status="unknown"
      className={cn('flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm', pad)}
    >
      <CircleAlert aria-hidden="true" className="text-medkit-abnormal size-4 shrink-0" />
      <span className="text-medkit-abnormal font-semibold">{unknownMessage}</span>
    </p>
  ) : null

  return (
    <Card
      role="region"
      aria-labelledby={titleId}
      data-slot="immunization-list-grid"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={resolved}
      aria-busy={loading || undefined}
      className={cn(
        immunizationListGridVariants({ variant: look, dense: isDense }),
        (grid || statement) && 'pb-0',
        className,
      )}
      {...props}
    >
      <CardHeader>
        <CardTitle
          id={titleId}
          className={cn(
            isDense &&
              'text-muted-foreground text-[11px] font-semibold tracking-[0.08em] uppercase',
          )}
        >
          {title ?? 'Immunizations'}
        </CardTitle>
        {summary ? <CardDescription>{summary}</CardDescription> : null}
        {actions ? <CardAction className="flex items-center gap-2">{actions}</CardAction> : null}
      </CardHeader>
      <CardContent className="px-0">
        {loading ? (
          <div className={cn('flex flex-col gap-2', pad)}>
            {Array.from({ length: loadingRows }, (_, i) => (
              <div
                key={i}
                data-slot="immunization-skeleton"
                className="grid grid-cols-[8rem_repeat(3,minmax(0,1fr))] gap-3"
              >
                <Skeleton className="h-4" />
                <Skeleton className="h-4" />
                <Skeleton className="h-4" />
                <Skeleton className="h-4" />
              </div>
            ))}
          </div>
        ) : null}
        {statement ? <div className="border-t pb-(--card-spacing)">{statement}</div> : null}
        {grid ? (
          <Table aria-labelledby={titleId} className="border-t">
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead
                  scope="col"
                  className={cn(
                    'text-muted-foreground h-auto pl-(--card-spacing) text-[11px] font-semibold tracking-[0.08em] uppercase',
                    cellPad,
                  )}
                >
                  Vaccine
                </TableHead>
                {columns.map((label) => (
                  <TableHead
                    key={label}
                    scope="col"
                    className={cn(
                      'text-muted-foreground h-auto text-[11px] font-semibold tracking-[0.08em] uppercase',
                      cellPad,
                    )}
                  >
                    {label}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {grid.rows.map((row) => (
                <TableRow
                  key={row.vaccine}
                  data-slot="immunization-grid-row"
                  data-vaccine={row.vaccine}
                  className="hover:bg-transparent"
                >
                  <TableHead
                    scope="row"
                    className={cn('h-auto pl-(--card-spacing) align-top', cellPad)}
                  >
                    <span className="flex flex-col gap-0.5">
                      <span className="font-semibold whitespace-normal">{row.vaccine}</span>
                      {isDense ? null : (
                        <span
                          data-slot="immunization-dose-count"
                          className="text-muted-foreground text-xs font-normal"
                        >
                          {immunizationDoseCount(row)}
                        </span>
                      )}
                    </span>
                  </TableHead>
                  {[...row.doses, ...(grid.hasBooster ? [row.boosters] : [])].map(
                    (entries, index) => {
                      const column = columns[index]!
                      const outside =
                        row.of !== undefined && index < grid.doseColumns
                          ? index >= row.of && entries.length === 0
                          : false
                      return (
                        <TableCell
                          key={column}
                          data-slot="immunization-grid-cell"
                          data-empty={entries.length === 0 || undefined}
                          className={cn('align-top', cellPad, outside && 'bg-muted/40')}
                        >
                          {entries.length === 0 ? (
                            <span className="text-muted-foreground">
                              <span aria-hidden="true">—</span>
                              <span className="sr-only">
                                {outside ? 'Not part of the series' : 'No record'}
                              </span>
                            </span>
                          ) : (
                            <span className="flex flex-col items-start gap-1.5">
                              {entries.map((entry, i) => (
                                <GridDose
                                  key={entry.id ?? i}
                                  entry={entry}
                                  dense={isDense}
                                  label={`${row.vaccine}, ${column}: ${immunizationGridCellText(entry)}`}
                                  onSelect={onSelect}
                                />
                              ))}
                            </span>
                          )}
                        </TableCell>
                      )
                    },
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : null}
      </CardContent>
    </Card>
  )
}

function GridDose({
  entry,
  dense,
  label,
  onSelect,
}: {
  entry: Immunization
  dense: boolean
  label: string
  onSelect?: (immunization: Immunization) => void
}) {
  const status: ImmunizationStatus = entry.status ?? 'given'
  const tone = immunizationStatusTone[status]
  const Icon = immunizationStatusIcon[status]
  const word = immunizationStatusLabel[status]
  const pending = status === 'due' || status === 'overdue'
  const date = immunizationDate({ date: pending ? entry.dueDate : entry.date })
  const details = immunizationDetails(entry)
  const tooltip = [details, entry.note].filter(Boolean).join(' · ') || undefined
  // A free label ("2025–26 season") is shown in the cell; "Booster" is the column already.
  const caption = entry.doseLabel && !/^booster$/i.test(entry.doseLabel) ? entry.doseLabel : null

  const wordNode =
    status === 'given' ? (
      <span className="sr-only">{word} </span>
    ) : tone === 'abnormal' ? (
      <Badge
        variant="outline"
        className="border-medkit-abnormal/40 bg-medkit-abnormal-soft text-medkit-abnormal h-5 gap-1 px-1.5 text-[11px] font-semibold"
      >
        {Icon ? <Icon aria-hidden="true" /> : null}
        {word}
      </Badge>
    ) : (
      <span
        className={cn(
          'flex items-center gap-1 text-xs font-semibold',
          tone === 'muted' && 'text-muted-foreground',
        )}
      >
        {Icon ? <Icon aria-hidden="true" className="size-3.5 shrink-0" /> : null}
        {word}
      </span>
    )

  const body = (
    <>
      <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
        {wordNode}
        {date ? (
          <span className={cn('tabular-nums', tone === 'muted' && 'text-muted-foreground')}>
            {formatDate(date)}
          </span>
        ) : status === 'given' ? (
          <span aria-hidden="true">{word}</span>
        ) : null}
      </span>
      {caption ? <span className="text-muted-foreground text-xs">{caption}</span> : null}
      {!dense && entry.lot ? (
        <span data-slot="immunization-lot" className="text-muted-foreground font-mono text-xs">
          Lot {entry.lot}
        </span>
      ) : null}
      {!dense && entry.note ? (
        <span className="text-muted-foreground max-w-[22ch] text-xs whitespace-normal">
          {entry.note}
        </span>
      ) : null}
    </>
  )

  const shared = {
    'data-slot': 'immunization-grid-dose',
    'data-status': status,
    'data-tone': tone,
    title: tooltip,
  }

  return onSelect ? (
    <Button
      type="button"
      variant="ghost"
      aria-label={label}
      onClick={() => onSelect(entry)}
      className="-mx-1.5 -my-1 h-auto flex-col items-start gap-0.5 px-1.5 py-1 text-left font-normal"
      {...shared}
    >
      {body}
    </Button>
  ) : (
    <span className="flex flex-col items-start gap-0.5" {...shared}>
      {body}
    </span>
  )
}
