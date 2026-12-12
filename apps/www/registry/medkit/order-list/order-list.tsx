import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import {
  ChevronDown,
  ChevronUp,
  ClipboardList,
  FileText,
  FlaskConical,
  MessageSquare,
  PauseCircle,
  Pill,
  ScanLine,
  Scissors,
  Siren,
  Utensils,
} from 'lucide-react'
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
  formatDateTime,
  groupOrders,
  orderKindLabel,
  orderPriorityLabel,
  orderStatusLabel,
  type Order,
  type OrderKind,
  type OrderPriority,
  type OrderStatus,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Words live in `@/lib/medkit`; icons and tones are here. STAT uses the critical
 * tone, urgent the abnormal tone, held the abnormal tone; each is always shown as its word.
 */
export const orderKindIcon: Record<OrderKind, typeof Pill> = {
  medication: Pill,
  lab: FlaskConical,
  imaging: ScanLine,
  procedure: Scissors,
  diet: Utensils,
  nursing: ClipboardList,
  consult: MessageSquare,
  other: FileText,
}

export const orderPriorityTone: Record<OrderPriority, 'critical' | 'abnormal' | null> = {
  stat: 'critical',
  urgent: 'abnormal',
  routine: null,
}

export type OrderStatusTone = 'active' | 'held' | 'neutral' | 'muted'

export const orderStatusTone: Record<OrderStatus, OrderStatusTone> = {
  active: 'active',
  pending: 'neutral',
  held: 'held',
  completed: 'muted',
  cancelled: 'muted',
}

const priorityClass: Record<'critical' | 'abnormal', string> = {
  critical: 'border-medkit-critical/40 bg-medkit-critical-soft text-medkit-critical',
  abnormal: 'border-medkit-abnormal/40 bg-medkit-abnormal-soft text-medkit-abnormal',
}

const statusClass: Record<OrderStatusTone, string> = {
  active: 'text-medkit-normal font-semibold',
  held: 'text-medkit-abnormal font-semibold',
  neutral: 'text-muted-foreground',
  muted: 'text-muted-foreground',
}

/**
 * Looks of the list. A variant changes the frame only: groups, rows, words and behaviour are
 * the same in every one. Applied on the shadcn `Card`. To add a look, add a key here.
 */
export const orderListVariants = cva('gap-3', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: '',
      /** No frame, no surface: for a sheet or a page section. */
      plain: 'bg-transparent shadow-none ring-0',
      /** Ring only, no surface fill. */
      outline: 'bg-transparent shadow-none',
    },
    /** One line per order, tighter spacing. */
    dense: {
      true: '[--card-spacing:--spacing(3)]',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type OrderListVariant = NonNullable<VariantProps<typeof orderListVariants>['variant']>

const rowPad = (dense: boolean) =>
  dense ? 'px-(--card-spacing) py-1.5' : 'px-(--card-spacing) py-2.5'

export interface OrderItemProps extends Omit<ComponentProps<'li'>, 'onSelect'> {
  order: Order
  timeZone?: string
  /** One line: icon, name, detail and the words; no ordered-by line or note. */
  dense?: boolean
  /** Show the kind word next to the name (off inside a kind group). */
  showKind?: boolean
  /** When given, the row is a button that reports the order. */
  onSelect?: (order: Order) => void
}

/** One order row. Renders an `li`, so place it in a `ul`. */
export function OrderItem({
  order,
  timeZone,
  dense = false,
  showKind = true,
  onSelect,
  className,
  ...props
}: OrderItemProps) {
  const status: OrderStatus = order.status ?? 'pending'
  const priority: OrderPriority = order.priority ?? 'routine'
  const tone = orderPriorityTone[priority]
  const finished = status === 'completed' || status === 'cancelled'
  const Icon = orderKindIcon[order.kind]

  const orderedLine = [
    order.orderedAt ? `Ordered ${formatDateTime(order.orderedAt, 'en-GB', timeZone)}` : null,
    order.orderedBy ? `by ${order.orderedBy}` : null,
  ]
    .filter(Boolean)
    .join(' ')
  const dueLine = order.dueAt ? `Due ${formatDateTime(order.dueAt, 'en-GB', timeZone)}` : null

  const words = (
    <>
      {tone ? (
        <Badge
          variant="outline"
          data-slot="order-priority"
          className={cn('h-5 gap-1 px-1.5 text-[11px] font-semibold', priorityClass[tone])}
        >
          {priority === 'stat' ? <Siren aria-hidden="true" /> : null}
          {orderPriorityLabel[priority]}
        </Badge>
      ) : null}
      <span
        data-slot="order-status"
        className={cn('flex items-center gap-1 text-xs', statusClass[orderStatusTone[status]])}
      >
        {status === 'held' ? <PauseCircle aria-hidden="true" className="size-3.5" /> : null}
        {orderStatusLabel[status]}
      </span>
    </>
  )

  const icon = (
    <Icon
      aria-hidden="true"
      className={cn('text-muted-foreground mt-0.5 shrink-0', dense ? 'size-3.5' : 'size-4')}
    />
  )

  const body = dense ? (
    <span className="flex min-w-0 flex-1 items-baseline gap-2">
      <span className={cn('shrink-0 truncate font-medium', finished && 'text-muted-foreground')}>
        {order.name}
      </span>
      {order.detail ? (
        <span className="text-muted-foreground min-w-0 truncate text-xs" title={order.detail}>
          {order.detail}
        </span>
      ) : null}
      <span className="ml-auto flex shrink-0 items-center gap-2">{words}</span>
    </span>
  ) : (
    <span className="flex min-w-0 flex-1 items-start justify-between gap-3">
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className={cn('font-semibold', finished && 'text-muted-foreground')}>
            {order.name}
          </span>
          {showKind ? (
            <span className="text-muted-foreground text-xs">{orderKindLabel[order.kind]}</span>
          ) : null}
        </span>
        {order.detail ? (
          <span className={cn('text-sm', finished && 'text-muted-foreground')}>{order.detail}</span>
        ) : null}
        {orderedLine || dueLine ? (
          <span className="text-muted-foreground text-xs">
            {[orderedLine, dueLine].filter(Boolean).join(' · ')}
          </span>
        ) : null}
        {order.note ? <span className="text-muted-foreground text-xs">{order.note}</span> : null}
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1">{words}</span>
    </span>
  )

  return (
    <li
      data-slot="order-item"
      data-kind={order.kind}
      data-status={status}
      data-priority={priority}
      className={cn('block', className)}
      {...props}
    >
      {onSelect ? (
        <button
          type="button"
          onClick={() => onSelect(order)}
          className={cn(
            'hover:bg-accent focus-visible:ring-ring/50 flex w-full items-start gap-3 text-left outline-none focus-visible:ring-[3px]',
            rowPad(dense),
          )}
        >
          {icon}
          {body}
        </button>
      ) : (
        <div className={cn('flex items-start gap-3', rowPad(dense))}>
          {icon}
          {body}
        </div>
      )}
    </li>
  )
}

export interface OrderListProps
  extends
    Omit<ComponentProps<typeof Card>, 'title' | 'onSelect'>,
    VariantProps<typeof orderListVariants> {
  orders: Order[]
  /** `kind` (default): one group per kind. `status`: one per status. `none`: the input order. */
  groupBy?: 'kind' | 'status' | 'none'
  timeZone?: string
  /** Show at most this many rows (across groups, in display order) behind a "Show N more" control. */
  max?: number
  onSelect?: (order: Order) => void
  /** Card title. Defaults to "Orders". */
  title?: ReactNode
  actions?: ReactNode
  loading?: boolean
  loadingRows?: number
}

/** Header line: "3 active · 2 pending · 1 STAT". */
export function summarizeOrdersLine(orders: Order[]): string {
  const active = orders.filter((o) => o.status === 'active').length
  const pending = orders.filter((o) => (o.status ?? 'pending') === 'pending').length
  const held = orders.filter((o) => o.status === 'held').length
  const stat = orders.filter(
    (o) => o.priority === 'stat' && o.status !== 'completed' && o.status !== 'cancelled',
  ).length
  const parts: string[] = []
  if (active) parts.push(`${active} active`)
  if (pending) parts.push(`${pending} pending`)
  if (held) parts.push(`${held} held`)
  if (stat) parts.push(`${stat} STAT`)
  if (parts.length) return parts.join(' · ')
  return orders.length ? 'No current orders' : ''
}

export function OrderList({
  orders,
  groupBy = 'kind',
  timeZone,
  max,
  onSelect,
  title,
  actions,
  loading = false,
  loadingRows = 3,
  variant,
  dense,
  className,
  ...props
}: OrderListProps) {
  const [expanded, setExpanded] = useState(false)
  const titleId = useId()
  const look: OrderListVariant = variant ?? 'default'
  const isDense = dense ?? false

  const groups: { key: OrderKind | OrderStatus | null; orders: Order[] }[] =
    groupBy === 'kind'
      ? groupOrders(orders, 'kind')
      : groupBy === 'status'
        ? groupOrders(orders, 'status')
        : orders.length
          ? [{ key: null, orders }]
          : []
  const total = orders.length
  const limit = max !== undefined && !expanded ? max : total
  const hidden = Math.max(0, total - limit)
  let remaining = limit
  const visibleGroups = groups
    .map((group) => {
      const slice = group.orders.slice(0, Math.max(0, remaining))
      remaining -= slice.length
      return { ...group, orders: slice }
    })
    .filter((group) => group.orders.length > 0)

  const showList = !loading && total > 0
  const summary = loading ? '' : summarizeOrdersLine(orders)
  const headingFor = (key: OrderKind | OrderStatus) =>
    groupBy === 'kind' ? orderKindLabel[key as OrderKind] : orderStatusLabel[key as OrderStatus]

  return (
    <Card
      role="region"
      aria-labelledby={titleId}
      data-slot="order-list"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      className={cn(
        orderListVariants({ variant: look, dense: isDense }),
        (showList || (!loading && total === 0)) && 'pb-0',
        className,
      )}
      {...props}
    >
      <CardHeader>
        <CardTitle id={titleId}>{title ?? 'Orders'}</CardTitle>
        {summary ? <CardDescription>{summary}</CardDescription> : null}
        {actions ? <CardAction className="flex items-center gap-2">{actions}</CardAction> : null}
      </CardHeader>
      <CardContent className="px-0">
        {loading ? (
          <div className={cn('flex flex-col gap-2', rowPad(isDense))}>
            {Array.from({ length: loadingRows }, (_, i) => (
              <div key={i} data-slot="order-skeleton" className="flex items-center gap-3">
                <Skeleton className="size-4" />
                <Skeleton className="h-4 w-44" />
              </div>
            ))}
          </div>
        ) : null}
        {!loading && total === 0 ? (
          <div className="border-t pb-(--card-spacing)">
            <p
              data-slot="order-empty"
              className={cn('text-muted-foreground text-sm', rowPad(isDense))}
            >
              No orders
            </p>
          </div>
        ) : null}
        {showList
          ? visibleGroups.map((group) => (
              <OrderGroupSection
                key={group.key ?? 'all'}
                heading={group.key ? headingFor(group.key) : null}
                groupKey={group.key}
                orders={group.orders}
                timeZone={timeZone}
                dense={isDense}
                showKind={groupBy !== 'kind'}
                onSelect={onSelect}
                labelledBy={titleId}
              />
            ))
          : null}
        {showList && max !== undefined && total > max ? (
          <div className="border-t px-(--card-spacing) py-1.5">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? 'Show less' : `Show ${hidden} more`}
              {expanded ? (
                <ChevronUp aria-hidden="true" data-icon="inline-end" />
              ) : (
                <ChevronDown aria-hidden="true" data-icon="inline-end" />
              )}
            </Button>
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}

function OrderGroupSection({
  heading,
  groupKey,
  orders,
  timeZone,
  dense,
  showKind,
  onSelect,
  labelledBy,
}: {
  heading: string | null
  groupKey: string | null
  orders: Order[]
  timeZone?: string
  dense: boolean
  showKind: boolean
  onSelect?: (order: Order) => void
  labelledBy: string
}) {
  const headingId = useId()
  return (
    <section data-slot="order-group" data-group={groupKey ?? 'all'} className="border-t">
      {heading ? (
        <h4
          id={headingId}
          className="text-muted-foreground px-(--card-spacing) pt-2 pb-1 text-[11px] font-semibold tracking-[0.08em] uppercase"
        >
          {heading}
        </h4>
      ) : null}
      <ul aria-labelledby={heading ? headingId : labelledBy} className="divide-y">
        {orders.map((order, index) => (
          <OrderItem
            key={order.id ?? `${order.name}-${index}`}
            order={order}
            timeZone={timeZone}
            dense={dense}
            showKind={showKind}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </section>
  )
}
