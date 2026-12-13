import { useId } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { queueBoardLabel, type QueueBoardProps } from '@/components/queue-board'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { queueStatusLabel, sortQueue, type QueueStatus, type QueueTicket } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Queue Board, list design: the same `QueueTicket` records as `queue-board`, for the monitor on
 * a reception desk rather than a wall. A compact table of stations with the ticket now being
 * served, its status and lane in words (announced politely when it changes), then the waiting
 * tickets in issue order with their position. Words come from `queue-board`. Numbers only;
 * never a name.
 */

/**
 * Looks of the list. A variant changes the frame only: tables, words and behaviour are the
 * same in every one. The root carries `data-variant` and `data-dense`. To add a look, add a key.
 */
export const queueBoardListVariants = cva('flex min-w-0 flex-col text-sm', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground gap-4 rounded-xl border p-4 shadow-sm',
      /** No frame, no surface: for a panel or a page section. */
      plain: 'gap-4',
      /** Border only, no surface fill or shadow. */
      outline: 'gap-4 rounded-xl border p-4',
    },
    /** Tighter rows and headings: for a side panel next to the desk's own work. */
    dense: {
      true: 'gap-3 [&_td]:py-1 [&_th]:h-8',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type QueueBoardListVariant = NonNullable<
  VariantProps<typeof queueBoardListVariants>['variant']
>

/** Same props as `QueueBoard`. */
export type QueueBoardListProps = Omit<QueueBoardProps, 'variant' | 'dense'> &
  VariantProps<typeof queueBoardListVariants>

const calledStatuses: QueueStatus[] = ['called', 'in-progress']
const headClass = 'text-muted-foreground h-9 text-xs font-semibold tracking-wider uppercase'
const sectionHeading = 'text-muted-foreground text-xs font-semibold tracking-wider uppercase'

function Lane({ lane }: { lane?: string }) {
  return lane ? (
    <span>{lane}</span>
  ) : (
    <>
      <span aria-hidden="true" className="text-muted-foreground">
        —
      </span>
      <span className="sr-only">No lane</span>
    </>
  )
}

export function QueueBoardList({
  tickets,
  stations,
  showDone = false,
  title = queueBoardLabel.title,
  variant,
  dense,
  className,
  ...props
}: QueueBoardListProps) {
  const look: QueueBoardListVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const sorted = sortQueue(tickets)
  const called = sorted.filter((t) => calledStatuses.includes(t.status))
  const waiting = sorted.filter((t) => t.status === 'waiting')
  const finished = sorted.filter((t) => t.status === 'done' || t.status === 'skipped')
  const stationOf = (t: QueueTicket) => t.station ?? queueBoardLabel.unassigned
  const stationList = stations ?? Array.from(new Set(called.map(stationOf)))
  const rows: { station: string; ticket?: QueueTicket }[] = [
    ...stationList.map((station) => ({
      station,
      ticket: called.find((t) => stationOf(t) === station),
    })),
    // A called ticket at an unlisted station is still shown rather than hidden.
    ...called
      .filter((t) => !stationList.includes(stationOf(t)))
      .map((t) => ({ station: stationOf(t), ticket: t })),
  ]
  const number = 'font-mono font-semibold tabular-nums'

  return (
    <section
      data-slot="queue-board-list"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-labelledby={`${id}-title`}
      className={cn(queueBoardListVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2
          id={`${id}-title`}
          className={cn('leading-tight font-semibold', isDense ? 'text-base' : 'text-lg')}
        >
          {title}
        </h2>
        <span data-slot="queue-board-list-count" className="text-muted-foreground">
          {queueBoardLabel.waitingCount(waiting.length)}
        </span>
      </div>

      <section
        aria-labelledby={`${id}-serving`}
        aria-live="polite"
        aria-atomic="true"
        className="flex flex-col gap-1.5"
      >
        <h3 id={`${id}-serving`} className={sectionHeading}>
          {queueBoardLabel.nowServing}
        </h3>
        {rows.length === 0 ? (
          <p className="text-muted-foreground">{queueBoardLabel.nobodyCalled}</p>
        ) : (
          <Table aria-labelledby={`${id}-serving`}>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead scope="col" className={headClass}>
                  Station
                </TableHead>
                <TableHead scope="col" className={headClass}>
                  Ticket
                </TableHead>
                <TableHead scope="col" className={headClass}>
                  Status
                </TableHead>
                <TableHead scope="col" className={headClass}>
                  Lane
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map(({ station, ticket }) => (
                <TableRow
                  key={ticket?.id ?? `${station}-${ticket?.number ?? ''}`}
                  data-slot="queue-station"
                  data-status={ticket?.status}
                >
                  <TableHead scope="row" className="h-auto font-medium">
                    {station}
                  </TableHead>
                  <TableCell className={cn(number, isDense ? 'text-base' : 'text-lg')}>
                    {ticket ? ticket.number : null}
                  </TableCell>
                  <TableCell
                    className={cn(ticket ? 'font-medium' : 'text-muted-foreground', 'text-wrap')}
                  >
                    {ticket ? queueStatusLabel[ticket.status] : queueBoardLabel.nobodyCalled}
                  </TableCell>
                  <TableCell>{ticket ? <Lane lane={ticket.lane} /> : null}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </section>

      <section aria-labelledby={`${id}-waiting`} className="flex flex-col gap-1.5">
        <h3 id={`${id}-waiting`} className={sectionHeading}>
          {queueBoardLabel.waiting}
        </h3>
        {waiting.length === 0 ? (
          <p className="text-muted-foreground">{queueBoardLabel.nobodyWaiting}</p>
        ) : (
          <Table aria-labelledby={`${id}-waiting`}>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead scope="col" className={cn(headClass, 'w-12')}>
                  #
                </TableHead>
                <TableHead scope="col" className={headClass}>
                  Ticket
                </TableHead>
                <TableHead scope="col" className={headClass}>
                  Lane
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {waiting.map((ticket, index) => (
                <TableRow
                  key={ticket.id ?? ticket.number}
                  data-slot="queue-waiting"
                  data-status={ticket.status}
                >
                  <TableCell className="text-muted-foreground tabular-nums">{index + 1}</TableCell>
                  <TableHead scope="row" className={cn('h-auto', number)}>
                    {ticket.number}
                  </TableHead>
                  <TableCell>
                    <Lane lane={ticket.lane} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </section>

      {showDone && finished.length > 0 ? (
        <section aria-labelledby={`${id}-finished`} className="flex flex-col gap-1.5">
          <h3 id={`${id}-finished`} className={sectionHeading}>
            {queueBoardLabel.finished}
          </h3>
          <Table aria-labelledby={`${id}-finished`}>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead scope="col" className={headClass}>
                  Ticket
                </TableHead>
                <TableHead scope="col" className={headClass}>
                  Status
                </TableHead>
                <TableHead scope="col" className={headClass}>
                  Station
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="text-muted-foreground">
              {finished.map((ticket) => (
                <TableRow
                  key={ticket.id ?? ticket.number}
                  data-slot="queue-finished"
                  data-status={ticket.status}
                >
                  <TableHead scope="row" className={cn('text-muted-foreground h-auto', number)}>
                    {ticket.number}
                  </TableHead>
                  <TableCell>{queueStatusLabel[ticket.status]}</TableCell>
                  <TableCell>{ticket.station ?? null}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>
      ) : null}
    </section>
  )
}
