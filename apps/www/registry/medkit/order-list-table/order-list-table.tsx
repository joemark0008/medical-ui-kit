import type { ComponentProps, KeyboardEvent, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { PauseCircle, Siren } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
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
import {
  orderKindIcon,
  orderPriorityTone,
  orderStatusTone,
  type OrderStatusTone,
} from '@/components/order-list'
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

/**
 * Order List, table design: the same `Order[]` as `order-list`, laid out as a table for order
 * review (ward rounds, pharmacy verification, handover). One row per order with the priority
 * and status always in words, STAT first in each group, grouped by status (default), by kind or
 * not at all. On a narrow container the Kind and Ordered columns fold under the order. Same
 * record as the list, so you can swap one for the other without changing your data.
 */

/** The columns, in display order. */
export type OrderTableColumn = 'order' | 'kind' | 'priority' | 'status' | 'ordered' | 'due'

export const orderTableColumns: readonly OrderTableColumn[] = [
  'order',
  'kind',
  'priority',
  'status',
  'ordered',
  'due',
]

/** Column header words. Edit after install. */
export const orderTableColumnLabel: Record<OrderTableColumn, string> = {
  order: 'Order',
  kind: 'Kind',
  priority: 'Priority',
  status: 'Status',
  ordered: 'Ordered',
  due: 'Due',
}

/**
 * Looks of the table. A variant changes surfaces, rules and spacing only; columns, groups,
 * words and behaviour are the same in every one. To add a look, add a key here and in
 * `rowVariant`.
 */
export const orderListTableVariants = cva('@container/order-table relative w-full', {
  variants: {
    variant: {
      /** Framed card, the house default. */
      default: 'bg-card overflow-hidden rounded-xl border',
      /** No frame or background: for embedding in a card, sheet or page section. */
      plain: '',
      /** Framed, with alternate rows tinted for long order sets. */
      striped: 'bg-card overflow-hidden rounded-xl border',
    },
    /** One line per row: smaller type, tighter cells, no detail or note. */
    dense: {
      true: 'text-xs [&_td]:py-1 [&_th]:h-8',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type OrderListTableVariant = NonNullable<
  VariantProps<typeof orderListTableVariants>['variant']
>

const rowVariant: Record<OrderListTableVariant, string> = {
  default: '',
  plain: '',
  striped: 'even:bg-muted/40',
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

/** Column header words read as eyebrow labels. */
const headClass = 'text-muted-foreground text-xs font-semibold tracking-wider uppercase'

/** Kind and Ordered only show from the `@xl` container width; below it they fold under the order. */
const wideOnly = 'hidden @xl/order-table:table-cell'

function Dash({ label }: { label: string }) {
  return (
    <span className="text-muted-foreground" aria-label={label}>
      —
    </span>
  )
}

export interface OrderListTableProps
  extends Omit<ComponentProps<'div'>, 'onSelect'>, VariantProps<typeof orderListTableVariants> {
  orders: Order[]
  /** `status` (default): a heading row per status. `kind`: one per kind. `none`: the input order. */
  groupBy?: 'status' | 'kind' | 'none'
  timeZone?: string
  loading?: boolean
  loadingRows?: number
  /** Shown when there are no orders. Defaults to "No orders". */
  emptyMessage?: ReactNode
  caption?: ReactNode
  /** Row marked as selected. */
  selectedId?: string
  /** Makes order rows interactive (click, Enter, Space). */
  onSelect?: (order: Order) => void
  /** Adds an Actions column (verify, hold, discontinue); clicks inside it do not select the row. */
  renderActions?: (order: Order) => ReactNode
}

interface OrderRowProps {
  order: Order
  look: OrderListTableVariant
  dense: boolean
  timeZone?: string
  selected: boolean
  onSelect?: (order: Order) => void
  renderActions?: (order: Order) => ReactNode
}

function OrderRow({
  order,
  look,
  dense,
  timeZone,
  selected,
  onSelect,
  renderActions,
}: OrderRowProps) {
  const status: OrderStatus = order.status ?? 'pending'
  const priority: OrderPriority = order.priority ?? 'routine'
  const tone = orderPriorityTone[priority]
  const finished = status === 'completed' || status === 'cancelled'
  const Icon = orderKindIcon[order.kind]
  const orderedAt = order.orderedAt ? formatDateTime(order.orderedAt, 'en-GB', timeZone) : null
  const ordered = [orderedAt, order.orderedBy ? `by ${order.orderedBy}` : null].filter(Boolean)
  const folded = [
    orderKindLabel[order.kind],
    ordered.length ? `Ordered ${ordered.join(' ')}` : null,
  ]
    .filter(Boolean)
    .join(' · ')

  function keyDown(event: KeyboardEvent<HTMLTableRowElement>) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(order)
    }
  }

  return (
    <TableRow
      data-slot="order-row"
      data-kind={order.kind}
      data-status={status}
      data-priority={priority}
      data-state={selected ? 'selected' : undefined}
      aria-selected={onSelect ? selected : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onClick={onSelect ? () => onSelect(order) : undefined}
      onKeyDown={onSelect ? keyDown : undefined}
      className={cn(
        rowVariant[look],
        finished && 'text-muted-foreground',
        onSelect &&
          'focus-visible:bg-muted/50 focus-visible:outline-ring/50 cursor-pointer outline-none focus-visible:-outline-offset-2 focus-visible:outline-2',
      )}
    >
      <TableCell className="min-w-44 whitespace-normal">
        <span
          data-slot="order-name"
          className={cn('font-medium', status === 'cancelled' && 'line-through')}
        >
          {order.name}
        </span>
        {!dense && order.detail ? (
          <span data-slot="order-detail" className="block">
            {order.detail}
          </span>
        ) : null}
        <span
          data-slot="order-folded"
          className="text-muted-foreground block text-xs @xl/order-table:hidden"
        >
          {folded}
        </span>
        {!dense && order.note ? (
          <span data-slot="order-note" className="text-muted-foreground block text-xs">
            {order.note}
          </span>
        ) : null}
      </TableCell>
      <TableCell className={wideOnly}>
        <span className="inline-flex items-center gap-1.5">
          <Icon aria-hidden="true" className="text-muted-foreground size-3.5 shrink-0" />
          {orderKindLabel[order.kind]}
        </span>
      </TableCell>
      <TableCell>
        {tone ? (
          <Badge
            variant="outline"
            data-slot="order-priority"
            className={cn('h-5 gap-1 px-1.5 text-[11px] font-semibold', priorityClass[tone])}
          >
            {priority === 'stat' ? <Siren aria-hidden="true" /> : null}
            {orderPriorityLabel[priority]}
          </Badge>
        ) : (
          <span data-slot="order-priority" className="text-muted-foreground">
            {orderPriorityLabel[priority]}
          </span>
        )}
      </TableCell>
      <TableCell>
        <span
          data-slot="order-status"
          className={cn('inline-flex items-center gap-1', statusClass[orderStatusTone[status]])}
        >
          {status === 'held' ? (
            <PauseCircle aria-hidden="true" className="size-3.5 shrink-0" />
          ) : null}
          {orderStatusLabel[status]}
        </span>
      </TableCell>
      <TableCell className={cn(wideOnly, 'tabular-nums')}>
        {ordered.length ? (
          dense ? (
            ordered.join(' ')
          ) : (
            <>
              {orderedAt ? <span className="block">{orderedAt}</span> : null}
              {order.orderedBy ? (
                <span className="text-muted-foreground block text-xs">{order.orderedBy}</span>
              ) : null}
            </>
          )
        ) : (
          <Dash label="Not recorded" />
        )}
      </TableCell>
      <TableCell className="tabular-nums">
        {order.dueAt ? (
          formatDateTime(order.dueAt, 'en-GB', timeZone)
        ) : (
          <Dash label="No due time" />
        )}
      </TableCell>
      {renderActions ? (
        <TableCell
          className="text-right"
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.stopPropagation()}
        >
          {renderActions(order)}
        </TableCell>
      ) : null}
    </TableRow>
  )
}

export function OrderListTable({
  orders,
  groupBy = 'status',
  timeZone,
  loading = false,
  loadingRows = 4,
  emptyMessage = 'No orders',
  caption,
  selectedId,
  onSelect,
  renderActions,
  variant,
  dense,
  className,
  ...props
}: OrderListTableProps) {
  const look: OrderListTableVariant = variant ?? 'default'
  const isDense = dense ?? false
  const columnCount = orderTableColumns.length + (renderActions ? 1 : 0)

  const groups: { key: OrderKind | OrderStatus | null; orders: Order[] }[] =
    groupBy === 'kind'
      ? groupOrders(orders, 'kind')
      : groupBy === 'status'
        ? groupOrders(orders, 'status')
        : [{ key: null, orders }]
  const headingFor = (key: OrderKind | OrderStatus) =>
    groupBy === 'kind' ? orderKindLabel[key as OrderKind] : orderStatusLabel[key as OrderStatus]

  return (
    <div
      data-slot="order-list-table"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      className={cn(orderListTableVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            {orderTableColumns.map((column) => (
              <TableHead
                key={column}
                className={cn(headClass, (column === 'kind' || column === 'ordered') && wideOnly)}
              >
                {orderTableColumnLabel[column]}
              </TableHead>
            ))}
            {renderActions ? (
              <TableHead className={cn(headClass, 'text-right')}>
                <span className="sr-only">Actions</span>
              </TableHead>
            ) : null}
          </TableRow>
        </TableHeader>
        {loading ? (
          <TableBody>
            {Array.from({ length: loadingRows }, (_, i) => (
              <TableRow key={i} data-slot="order-skeleton" className={rowVariant[look]}>
                {Array.from({ length: columnCount }, (_, j) => (
                  <TableCell key={j}>
                    <Skeleton className="h-4 w-full max-w-28" />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        ) : orders.length === 0 ? (
          <TableBody>
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={columnCount}
                data-slot="order-empty"
                className={cn(
                  'text-muted-foreground text-center whitespace-normal',
                  isDense ? 'h-14' : 'h-24',
                )}
              >
                {emptyMessage}
              </TableCell>
            </TableRow>
          </TableBody>
        ) : (
          groups.map((group) => (
            <TableBody
              key={group.key ?? 'all'}
              data-slot="order-group"
              data-group={group.key ?? 'all'}
            >
              {group.key ? (
                <TableRow data-slot="order-group-row" className="bg-muted/30 hover:bg-muted/30">
                  <TableHead
                    scope="colgroup"
                    colSpan={columnCount}
                    className="text-foreground h-9 text-sm font-semibold whitespace-normal"
                  >
                    {headingFor(group.key)}
                    <span className="text-muted-foreground font-normal">
                      {' '}
                      ({group.orders.length})
                    </span>
                  </TableHead>
                </TableRow>
              ) : null}
              {group.orders.map((order, index) => (
                <OrderRow
                  key={order.id ?? `${order.name}-${index}`}
                  order={order}
                  look={look}
                  dense={isDense}
                  timeZone={timeZone}
                  selected={selectedId !== undefined && order.id === selectedId}
                  onSelect={onSelect}
                  renderActions={renderActions}
                />
              ))}
            </TableBody>
          ))
        )}
      </Table>
    </div>
  )
}
