import { useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatAge, formatDate, initials, toDate } from '@/lib/medkit'
import { cn } from '@/lib/utils'

export type PatientTableStatus = 'active' | 'inactive' | 'admitted' | 'deceased'

export interface PatientTablePatient {
  id: string
  name: string
  mrn: string
  /** ISO date string ("1990-04-12") or Date. */
  dateOfBirth: string | Date
  sex?: 'female' | 'male' | 'other' | 'unknown'
  photoUrl?: string
  /** Known allergies; an empty list means "none known". Omit when unknown. */
  allergies?: string[]
  lastVisit?: string | Date
  status?: PatientTableStatus
}

export type PatientTableSortKey = 'name' | 'mrn' | 'dateOfBirth' | 'lastVisit'

export interface PatientTableSort {
  key: PatientTableSortKey
  direction: 'asc' | 'desc'
}

/**
 * Looks of the table. A variant changes surfaces, rules and spacing only; columns, semantics
 * and behaviour are the same in every one. To add a look, add a key here and in `rowVariant`.
 */
export const patientTableVariants = cva('relative w-full', {
  variants: {
    variant: {
      /** Framed card, the house default. */
      default: 'bg-card overflow-hidden rounded-xl border',
      /** No frame or background: for embedding in a card, sheet or page section. */
      plain: '',
      /** Framed, with alternate rows tinted for long lists. */
      striped: 'bg-card overflow-hidden rounded-xl border',
      /** Framed, with a shaded header and column rules: the classic EMR grid. */
      grid: 'bg-card overflow-hidden rounded-xl border [&_thead_tr]:bg-muted/40 [&_td:not(:last-child)]:border-r [&_th:not(:last-child)]:border-r',
    },
    /** One line per row: smaller type, tighter cells, no avatar or secondary lines. */
    dense: {
      true: 'text-xs [&_td]:py-1 [&_th]:h-8',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type PatientTableVariant = NonNullable<VariantProps<typeof patientTableVariants>['variant']>

/** Per-row classes of each variant; kept on the row so hover and selection still win. */
const rowVariant: Record<PatientTableVariant, string> = {
  default: '',
  plain: '',
  striped: 'even:bg-muted/40',
  grid: '',
}

export interface PatientTableProps
  extends Omit<ComponentProps<'div'>, 'onSelect'>, VariantProps<typeof patientTableVariants> {
  patients: PatientTablePatient[]
  /** Show placeholder rows instead of data. */
  loading?: boolean
  /** Number of placeholder rows while loading. */
  loadingRows?: number
  /** Shown when there are no patients and not loading. */
  emptyMessage?: ReactNode
  caption?: ReactNode
  /** Row marked as selected. */
  selectedId?: string
  /** Makes rows interactive (click, Enter, Space). */
  onSelect?: (patient: PatientTablePatient) => void
  /** Adds an Actions column; clicks inside it do not select the row. */
  renderActions?: (patient: PatientTablePatient) => ReactNode
  /** Client-side sorting on column headers. */
  sortable?: boolean
  defaultSort?: PatientTableSort
  onSortChange?: (sort: PatientTableSort) => void
  /** Reference date for ages; defaults to today. */
  now?: Date
}

const statusLabel: Record<PatientTableStatus, string> = {
  active: 'Active',
  inactive: 'Inactive',
  admitted: 'Admitted',
  deceased: 'Deceased',
}

const statusVariant: Record<PatientTableStatus, ComponentProps<typeof Badge>['variant']> = {
  active: 'secondary',
  inactive: 'outline',
  admitted: 'default',
  deceased: 'outline',
}

const MAX_ALLERGY_BADGES = 2

/** Column headers read as eyebrow labels. */
const headClass = 'text-muted-foreground text-xs font-semibold tracking-wider uppercase'

function compare(a: PatientTablePatient, b: PatientTablePatient, sort: PatientTableSort) {
  const dir = sort.direction === 'asc' ? 1 : -1
  switch (sort.key) {
    case 'name':
    case 'mrn':
      return a[sort.key].localeCompare(b[sort.key], undefined, { numeric: true }) * dir
    case 'dateOfBirth':
      return (toDate(a.dateOfBirth).getTime() - toDate(b.dateOfBirth).getTime()) * dir
    case 'lastVisit': {
      // Patients without a visit go last in both directions.
      if (!a.lastVisit && !b.lastVisit) return 0
      if (!a.lastVisit) return 1
      if (!b.lastVisit) return -1
      return (toDate(a.lastVisit).getTime() - toDate(b.lastVisit).getTime()) * dir
    }
  }
}

export function sortPatients(patients: PatientTablePatient[], sort?: PatientTableSort) {
  if (!sort) return patients
  return [...patients].sort((a, b) => compare(a, b, sort))
}

export function PatientTable({
  patients,
  loading = false,
  loadingRows = 5,
  emptyMessage = 'No patients',
  caption,
  selectedId,
  onSelect,
  renderActions,
  sortable = true,
  defaultSort,
  onSortChange,
  now,
  variant,
  dense,
  className,
  ...props
}: PatientTableProps) {
  const look: PatientTableVariant = variant ?? 'default'
  const isDense = dense ?? false
  const [sort, setSort] = useState<PatientTableSort | undefined>(defaultSort)
  const rows = sortable ? sortPatients(patients, sort) : patients
  const columnCount = 6 + (renderActions ? 1 : 0)

  function toggleSort(key: PatientTableSortKey) {
    const next: PatientTableSort =
      sort?.key === key
        ? { key, direction: sort.direction === 'asc' ? 'desc' : 'asc' }
        : { key, direction: 'asc' }
    setSort(next)
    onSortChange?.(next)
  }

  function header(label: string, key?: PatientTableSortKey, className?: string) {
    if (!key || !sortable)
      return <TableHead className={cn(headClass, className)}>{label}</TableHead>
    const active = sort?.key === key
    const ariaSort = active ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'
    const Icon = active ? (sort.direction === 'asc' ? ArrowUp : ArrowDown) : ArrowUpDown
    return (
      <TableHead aria-sort={ariaSort} className={cn(headClass, className)}>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="-ml-2.5 h-8 text-xs font-semibold tracking-wider uppercase"
          onClick={() => toggleSort(key)}
        >
          {label}
          <Icon aria-hidden="true" data-icon="inline-end" className="text-muted-foreground" />
        </Button>
      </TableHead>
    )
  }

  function rowKeyDown(event: KeyboardEvent<HTMLTableRowElement>, patient: PatientTablePatient) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(patient)
    }
  }

  return (
    <div
      data-slot="patient-table"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      className={cn(patientTableVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            {header('Patient', 'name')}
            {header('MRN', 'mrn')}
            {header('Age', 'dateOfBirth')}
            <TableHead className={headClass}>Allergies</TableHead>
            {header('Last visit', 'lastVisit')}
            <TableHead className={headClass}>Status</TableHead>
            {renderActions ? (
              <TableHead className={cn(headClass, 'text-right')}>
                <span className="sr-only">Actions</span>
              </TableHead>
            ) : null}
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            Array.from({ length: loadingRows }, (_, i) => (
              <TableRow key={i} className={rowVariant[look]}>
                {Array.from({ length: columnCount }, (_, j) => (
                  <TableCell key={j}>
                    <Skeleton className="h-4 w-full max-w-32" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columnCount} className="text-muted-foreground h-24 text-center">
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            rows.map((patient) => {
              const selected = selectedId !== undefined && patient.id === selectedId
              const allergies = patient.allergies
              return (
                <TableRow
                  key={patient.id}
                  data-state={selected ? 'selected' : undefined}
                  aria-selected={onSelect ? selected : undefined}
                  tabIndex={onSelect ? 0 : undefined}
                  onClick={onSelect ? () => onSelect(patient) : undefined}
                  onKeyDown={onSelect ? (event) => rowKeyDown(event, patient) : undefined}
                  className={cn(
                    rowVariant[look],
                    onSelect && 'focus-visible:bg-muted/50 cursor-pointer outline-none',
                  )}
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      {isDense ? null : (
                        <Avatar className="size-8">
                          <AvatarImage src={patient.photoUrl} alt="" />
                          <AvatarFallback className="text-xs">
                            {initials(patient.name)}
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div className="min-w-0">
                        <div className="truncate font-medium">{patient.name}</div>
                        {patient.sex && !isDense ? (
                          <div className="text-muted-foreground text-xs capitalize">
                            {patient.sex}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono">{patient.mrn}</TableCell>
                  <TableCell>
                    <div>{formatAge(patient.dateOfBirth, now)}</div>
                    {isDense ? null : (
                      <div className="text-muted-foreground text-xs">
                        {formatDate(patient.dateOfBirth)}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    {allergies === undefined ? (
                      <span className="text-muted-foreground" aria-label="Allergies unknown">
                        —
                      </span>
                    ) : allergies.length === 0 ? (
                      <span className="text-muted-foreground">None known</span>
                    ) : (
                      <ul className="flex flex-wrap gap-1" aria-label="Allergies">
                        {allergies.slice(0, MAX_ALLERGY_BADGES).map((allergy) => (
                          <li key={allergy}>
                            <Badge variant="destructive">{allergy}</Badge>
                          </li>
                        ))}
                        {allergies.length > MAX_ALLERGY_BADGES ? (
                          <li>
                            <Badge variant="outline">
                              +{allergies.length - MAX_ALLERGY_BADGES}
                            </Badge>
                          </li>
                        ) : null}
                      </ul>
                    )}
                  </TableCell>
                  <TableCell>
                    {patient.lastVisit ? (
                      formatDate(patient.lastVisit)
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {patient.status ? (
                      <Badge variant={statusVariant[patient.status]}>
                        {statusLabel[patient.status]}
                      </Badge>
                    ) : null}
                  </TableCell>
                  {renderActions ? (
                    <TableCell
                      className="text-right"
                      onClick={(event) => event.stopPropagation()}
                      onKeyDown={(event) => event.stopPropagation()}
                    >
                      {renderActions(patient)}
                    </TableCell>
                  ) : null}
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}
