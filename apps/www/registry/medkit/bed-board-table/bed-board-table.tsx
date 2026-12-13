import { useId } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import {
  bedSexLetter,
  bedStatusIcon,
  bedStatusTone,
  bedToneClass,
  summarizeBedsLine,
  type BedBoardProps,
} from '@/components/bed-board'
import { TriageBadge } from '@/components/triage-badge'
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
  bedStatusLabel,
  bedStatusOf,
  formatAge,
  formatLengthOfStay,
  groupBeds,
  type Bed,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Bed Board, table design: the same `Bed` records as `bed-board`, as one row per bed for a
 * nurse station on a desktop screen. Bays are row-group headers with their own counts; each row
 * reads bed, status (icon and word), patient with sex and age, triage, length of stay, flags
 * and note. Icons, tones and words come from `bed-board`, so both designs always agree.
 */

/**
 * Looks of the table. A variant changes the frame and row rules only: columns, words and
 * behaviour are the same in every one. Applied on the shadcn `Card`. To add a look, add a key.
 */
export const bedBoardTableVariants = cva('gap-3', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: '',
      /** No frame, no surface: for a page that is the table. */
      plain: 'bg-transparent shadow-none ring-0',
      /** Ring only, no surface fill, zebra bed rows. */
      striped: 'bg-transparent shadow-none [&_tr[data-slot=bed-row]:nth-child(even)]:bg-muted/40',
    },
    /** Tighter rows, the patient on one line without the MRN: for many beds on one screen. */
    dense: {
      true: '[--card-spacing:--spacing(3)] [&_td]:py-1 [&_th]:py-1',
      false: '[&_td]:py-2.5',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type BedBoardTableVariant = NonNullable<
  VariantProps<typeof bedBoardTableVariants>['variant']
>

/** Same props as `BedBoard`; `loadingTiles` is the number of placeholder rows. */
export type BedBoardTableProps = Omit<BedBoardProps, 'variant' | 'dense'> &
  VariantProps<typeof bedBoardTableVariants>

const columns = ['Bed', 'Status', 'Patient', 'Triage', 'Stay', 'Flags', 'Note'] as const

function demographicsOf(bed: Bed, now?: Date): string {
  const patient = bed.patient
  if (!patient) return ''
  let age: string | undefined
  try {
    age = formatAge(patient.dateOfBirth, now)
  } catch {
    age = undefined
  }
  const sex = patient.sex ? bedSexLetter[patient.sex] : ''
  return [sex, age].filter(Boolean).join(' ')
}

export function BedBoardTable({
  beds,
  bays,
  now,
  onSelect,
  title,
  actions,
  loading = false,
  loadingTiles = 6,
  variant,
  dense,
  className,
  ...props
}: BedBoardTableProps) {
  const titleId = useId()
  const look: BedBoardTableVariant = variant ?? 'default'
  const isDense = dense ?? false
  const groups = loading ? [] : groupBeds(beds, bays)
  const summary = loading ? '' : summarizeBedsLine(beds)

  return (
    <Card
      role="region"
      aria-labelledby={titleId}
      data-slot="bed-board-table"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      className={cn(bedBoardTableVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <CardHeader>
        <CardTitle id={titleId}>{title ?? 'Beds'}</CardTitle>
        {summary ? <CardDescription>{summary}</CardDescription> : null}
        {actions ? <CardAction className="flex items-center gap-2">{actions}</CardAction> : null}
      </CardHeader>
      <CardContent className="px-0">
        <Table aria-labelledby={titleId}>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {columns.map((column, i) => (
                <TableHead
                  key={column}
                  scope="col"
                  className={cn(
                    'text-muted-foreground h-9 text-xs font-semibold tracking-wider uppercase',
                    i === 0 && 'pl-(--card-spacing)',
                    i === columns.length - 1 && 'pr-(--card-spacing)',
                  )}
                >
                  {column}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          {loading ? (
            <TableBody>
              {Array.from({ length: loadingTiles }, (_, i) => (
                <TableRow key={i} data-slot="bed-skeleton">
                  {columns.map((column, j) => (
                    <TableCell key={column} className={cn(j === 0 && 'pl-(--card-spacing)')}>
                      <Skeleton className="h-4 w-full max-w-24" />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          ) : groups.length === 0 ? (
            <TableBody>
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={columns.length}
                  data-slot="bed-empty"
                  className="text-muted-foreground h-20 text-center"
                >
                  No beds
                </TableCell>
              </TableRow>
            </TableBody>
          ) : (
            groups.map((group) => (
              <TableBody key={group.bay ?? '\0none'} data-slot="bed-bay">
                {group.bay || groups.length > 1 ? (
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    <TableHead
                      scope="rowgroup"
                      colSpan={columns.length}
                      className="h-8 px-(--card-spacing)"
                    >
                      <span className="flex flex-wrap items-baseline gap-x-3">
                        <span className="text-[11px] font-semibold tracking-[0.08em] uppercase">
                          {group.bay ?? 'Other beds'}
                        </span>
                        <span className="text-muted-foreground text-xs font-normal">
                          {summarizeBedsLine(group.beds)}
                        </span>
                      </span>
                    </TableHead>
                  </TableRow>
                ) : null}
                {group.beds.map((bed, index) => (
                  <BedRow
                    key={bed.id ?? `${bed.label}-${index}`}
                    bed={bed}
                    now={now}
                    dense={isDense}
                    onSelect={onSelect}
                  />
                ))}
              </TableBody>
            ))
          )}
        </Table>
      </CardContent>
    </Card>
  )
}

function BedRow({
  bed,
  now,
  dense,
  onSelect,
}: {
  bed: Bed
  now?: Date
  dense: boolean
  onSelect?: (bed: Bed) => void
}) {
  const status = bedStatusOf(bed)
  const Icon = bedStatusIcon[status]
  const patient = bed.patient
  const demographics = demographicsOf(bed, now)
  const stay = bed.admittedAt ? formatLengthOfStay(bed.admittedAt, now) : null
  const quiet = status === 'blocked' || status === 'cleaning'

  return (
    <TableRow
      data-slot="bed-row"
      data-status={status}
      data-level={bed.triageLevel}
      className={cn(quiet && 'text-muted-foreground')}
    >
      <TableHead scope="row" className="h-auto pl-(--card-spacing)">
        {onSelect ? (
          <Button
            type="button"
            variant="link"
            aria-label={`Bed ${bed.label}`}
            onClick={() => onSelect(bed)}
            className="text-foreground h-auto p-0 font-mono text-sm font-semibold"
          >
            {bed.label}
          </Button>
        ) : (
          <span className="font-mono text-sm font-semibold">{bed.label}</span>
        )}
      </TableHead>
      <TableCell>
        <span
          data-slot="bed-status"
          className={cn(
            'flex items-center gap-1.5 text-xs font-medium',
            bedToneClass[bedStatusTone[status]],
          )}
        >
          <Icon aria-hidden="true" className="size-3.5 shrink-0" />
          {bedStatusLabel[status]}
        </span>
      </TableCell>
      <TableCell className="whitespace-normal">
        {patient ? (
          <span className={cn('flex gap-x-2', dense ? 'items-baseline' : 'flex-col')}>
            <span className="text-foreground font-medium">{patient.name}</span>
            <span className="text-muted-foreground flex flex-wrap items-center gap-x-2 text-xs">
              {demographics ? <span>{demographics}</span> : null}
              {dense ? null : <span className="font-mono">{patient.mrn}</span>}
            </span>
          </span>
        ) : (
          <>
            <span aria-hidden="true" className="text-muted-foreground">
              —
            </span>
            <span className="sr-only">No patient</span>
          </>
        )}
      </TableCell>
      <TableCell>
        {bed.triageLevel ? <TriageBadge level={bed.triageLevel} dense /> : null}
      </TableCell>
      <TableCell className="text-muted-foreground text-xs tabular-nums">{stay}</TableCell>
      <TableCell className="whitespace-normal">
        {bed.flags?.length ? (
          <span className="flex flex-wrap gap-1">
            {bed.flags.map((flag) => (
              <Badge key={flag} variant="outline" className="h-5 px-1.5 text-[11px]">
                {flag}
              </Badge>
            ))}
          </span>
        ) : null}
      </TableCell>
      <TableCell className="text-muted-foreground min-w-48 pr-(--card-spacing) text-xs whitespace-normal">
        {bed.note}
      </TableCell>
    </TableRow>
  )
}
