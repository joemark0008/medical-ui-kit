import {
  useId,
  useMemo,
  useState,
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Download,
  Eye,
  LogIn,
  LogOut,
  Pencil,
  Plus,
  Printer,
  ShieldX,
  Trash2,
  type LucideIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  auditActionLabel,
  formatDateTime,
  toDate,
  type AuditAction,
  type AuditEvent,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the clinic's voice or language.
 */
export const auditLogTableLabel = {
  when: 'When',
  who: 'Who',
  action: 'Action',
  subject: 'Subject',
  detail: 'Detail',
  source: 'Source',
  filterAction: 'Action',
  allActions: 'All actions',
  search: 'Search',
  searchHint: 'Subject or person',
  empty: 'No events match',
  count: (shown: number, total: number) =>
    shown === total ? `${total} events` : `${shown} of ${total} events`,
} as const

export { auditActionLabel }

/** Icon per action: the non-colour cue next to the word. */
export const auditActionIcon: Record<AuditAction, LucideIcon> = {
  view: Eye,
  create: Plus,
  update: Pencil,
  delete: Trash2,
  print: Printer,
  export: Download,
  'sign-in': LogIn,
  'sign-out': LogOut,
  denied: ShieldX,
}

/** Actions in the order the filter lists them. */
export const auditActions: AuditAction[] = [
  'view',
  'create',
  'update',
  'delete',
  'print',
  'export',
  'sign-in',
  'sign-out',
  'denied',
]

export type AuditLogSortKey = 'at' | 'actor'

export interface AuditLogSort {
  key: AuditLogSortKey
  direction: 'asc' | 'desc'
}

/**
 * Looks of the table. A variant changes surfaces, rules and spacing only; columns, semantics
 * and behaviour are the same in every one. To add a look, add a key here and in `rowVariant`.
 */
export const auditLogTableVariants = cva('flex min-w-0 flex-col gap-3', {
  variants: {
    variant: {
      /** Framed card, the house default. */
      default:
        '[&_[data-slot=audit-log-table-frame]]:bg-card [&_[data-slot=audit-log-table-frame]]:overflow-hidden [&_[data-slot=audit-log-table-frame]]:rounded-xl [&_[data-slot=audit-log-table-frame]]:border',
      /** Framed, with alternate rows tinted for long logs. */
      striped:
        '[&_[data-slot=audit-log-table-frame]]:bg-card [&_[data-slot=audit-log-table-frame]]:overflow-hidden [&_[data-slot=audit-log-table-frame]]:rounded-xl [&_[data-slot=audit-log-table-frame]]:border',
      /** No frame or background: for embedding in a card or a page section. */
      plain: '',
    },
    /** Smaller type and tighter cells. */
    dense: {
      true: 'text-xs [&_td]:py-1 [&_th]:h-8',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type AuditLogTableVariant = NonNullable<
  VariantProps<typeof auditLogTableVariants>['variant']
>

const rowVariant: Record<AuditLogTableVariant, string> = {
  default: '',
  striped: 'even:bg-muted/40',
  plain: '',
}

export interface AuditLogTableProps
  extends
    Omit<ComponentProps<'section'>, 'onSelect' | 'title'>,
    VariantProps<typeof auditLogTableVariants> {
  events: AuditEvent[]
  /** Zone the times are shown in; defaults to the viewer's. */
  timeZone?: string
  locale?: string
  caption?: ReactNode
  /** Makes rows interactive (click, Enter, Space). */
  onSelect?: (event: AuditEvent) => void
  /** Row marked as selected. */
  selectedId?: string
  /** Initial sort; defaults to newest first. */
  defaultSort?: AuditLogSort
  /** Initial action filter. */
  defaultAction?: AuditAction
  /** Hide the filter toolbar. */
  hideToolbar?: boolean
}

/** The value the Select carries for "All"; Radix selects cannot carry an empty string. */
const ALL = '__all__'

const headClass = 'text-muted-foreground text-xs font-semibold tracking-wider uppercase'

function compare(a: AuditEvent, b: AuditEvent, sort: AuditLogSort): number {
  const dir = sort.direction === 'asc' ? 1 : -1
  if (sort.key === 'actor') return a.actor.name.localeCompare(b.actor.name) * dir
  return (toDate(a.at).getTime() - toDate(b.at).getTime()) * dir
}

export function sortAuditEvents(events: AuditEvent[], sort: AuditLogSort): AuditEvent[] {
  return [...events].sort((a, b) => compare(a, b, sort))
}

export function filterAuditEvents(
  events: AuditEvent[],
  filter: { action?: AuditAction; query?: string },
): AuditEvent[] {
  const query = filter.query?.trim().toLowerCase()
  return events.filter(
    (event) =>
      (!filter.action || event.action === filter.action) &&
      (!query ||
        event.subject.toLowerCase().includes(query) ||
        event.actor.name.toLowerCase().includes(query)),
  )
}

/**
 * The access log: when, who, what was done in words with an icon, to which record, with the
 * detail and source the application recorded. Filter by action and text, sort by time or
 * person; denied access carries a warning cue.
 */
export function AuditLogTable({
  events,
  timeZone,
  locale,
  caption,
  onSelect,
  selectedId,
  defaultSort = { key: 'at', direction: 'desc' },
  defaultAction,
  hideToolbar = false,
  variant,
  dense,
  className,
  ...props
}: AuditLogTableProps) {
  const look: AuditLogTableVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [sort, setSort] = useState<AuditLogSort>(defaultSort)
  const [action, setAction] = useState<AuditAction | undefined>(defaultAction)
  const [query, setQuery] = useState('')

  const present = useMemo(
    () => auditActions.filter((a) => events.some((e) => e.action === a)),
    [events],
  )
  const rows = sortAuditEvents(filterAuditEvents(events, { action, query }), sort)
  const columnCount = 6

  function toggleSort(key: AuditLogSortKey) {
    setSort((current) =>
      current.key === key
        ? { key, direction: current.direction === 'asc' ? 'desc' : 'asc' }
        : { key, direction: key === 'at' ? 'desc' : 'asc' },
    )
  }

  function header(label: string, key?: AuditLogSortKey, className?: string) {
    if (!key) return <TableHead className={cn(headClass, className)}>{label}</TableHead>
    const active = sort.key === key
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

  function rowKeyDown(keyEvent: KeyboardEvent<HTMLTableRowElement>, event: AuditEvent) {
    if (keyEvent.target !== keyEvent.currentTarget) return
    if (keyEvent.key === 'Enter' || keyEvent.key === ' ') {
      keyEvent.preventDefault()
      onSelect?.(event)
    }
  }

  return (
    <section
      data-slot="audit-log-table"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-label={typeof caption === 'string' ? caption : 'Audit log'}
      className={cn(auditLogTableVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      {hideToolbar ? null : (
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label htmlFor={`${id}-action`}>{auditLogTableLabel.filterAction}</Label>
            <Select
              value={action ?? ALL}
              onValueChange={(value) =>
                setAction(value === ALL ? undefined : (value as AuditAction))
              }
            >
              <SelectTrigger id={`${id}-action`} className="w-44" size={isDense ? 'sm' : 'default'}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>{auditLogTableLabel.allActions}</SelectItem>
                {present.map((a) => (
                  <SelectItem key={a} value={a}>
                    {auditActionLabel[a]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label htmlFor={`${id}-query`}>{auditLogTableLabel.search}</Label>
            <Input
              id={`${id}-query`}
              type="search"
              placeholder={auditLogTableLabel.searchHint}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={cn('w-56', isDense && 'h-8')}
            />
          </div>
          <p className="text-muted-foreground ml-auto text-sm" aria-live="polite">
            {auditLogTableLabel.count(rows.length, events.length)}
          </p>
        </div>
      )}

      <div data-slot="audit-log-table-frame">
        <Table>
          {caption ? <TableCaption>{caption}</TableCaption> : null}
          <TableHeader>
            <TableRow>
              {header(auditLogTableLabel.when, 'at')}
              {header(auditLogTableLabel.who, 'actor')}
              {header(auditLogTableLabel.action)}
              {header(auditLogTableLabel.subject)}
              {header(auditLogTableLabel.detail)}
              {header(auditLogTableLabel.source)}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columnCount} className="text-muted-foreground h-24 text-center">
                  {auditLogTableLabel.empty}
                </TableCell>
              </TableRow>
            ) : (
              rows.map((event) => {
                const Icon = auditActionIcon[event.action]
                const denied = event.action === 'denied'
                const selected = selectedId !== undefined && event.id === selectedId
                return (
                  <TableRow
                    key={event.id}
                    data-action={event.action}
                    data-state={selected ? 'selected' : undefined}
                    aria-selected={onSelect ? selected : undefined}
                    tabIndex={onSelect ? 0 : undefined}
                    onClick={onSelect ? () => onSelect(event) : undefined}
                    onKeyDown={onSelect ? (e) => rowKeyDown(e, event) : undefined}
                    className={cn(
                      rowVariant[look],
                      onSelect && 'focus-visible:bg-muted/50 cursor-pointer outline-none',
                    )}
                  >
                    <TableCell className="whitespace-nowrap tabular-nums">
                      <time dateTime={toDate(event.at).toISOString()}>
                        {formatDateTime(event.at, locale, timeZone)}
                      </time>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{event.actor.name}</span>
                      {event.actor.role ? (
                        <span className="text-muted-foreground block text-xs">
                          {event.actor.role}
                        </span>
                      ) : null}
                    </TableCell>
                    <TableCell>
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 whitespace-nowrap',
                          denied && 'text-medkit-critical font-semibold',
                        )}
                      >
                        <Icon aria-hidden="true" className="size-3.5 shrink-0" />
                        {auditActionLabel[event.action]}
                      </span>
                    </TableCell>
                    <TableCell className="whitespace-normal">{event.subject}</TableCell>
                    <TableCell className="text-muted-foreground whitespace-normal">
                      {event.detail ?? '—'}
                    </TableCell>
                    <TableCell className="text-muted-foreground whitespace-nowrap">
                      {event.source ?? '—'}
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>
    </section>
  )
}
