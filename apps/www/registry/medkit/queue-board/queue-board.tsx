import { useId, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { queueStatusLabel, sortQueue, type QueueStatus, type QueueTicket } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the clinic's voice or language.
 */
export const queueBoardLabel = {
  title: 'Queue',
  nowServing: 'Now serving',
  waiting: 'Waiting',
  finished: 'Finished',
  nobodyCalled: 'No ticket is being called',
  nobodyWaiting: 'Nobody is waiting',
  waitingCount: (count: number) => (count === 1 ? '1 waiting' : `${count} waiting`),
  unassigned: 'Any counter',
} as const

export { queueStatusLabel }

/**
 * Looks of the board. A variant changes the frame only: tickets, words and behaviour are the
 * same in every one. To add a look, add a key here.
 */
export const queueBoardVariants = cva('flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border p-6 shadow-sm',
      /** No frame, no surface: for a full-screen display or a page section. */
      plain: '',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border p-6',
    },
    /** Smaller numbers and tighter spacing: for a side panel instead of a wall display. */
    dense: {
      true: 'gap-4',
      false: 'gap-8',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type QueueBoardVariant = NonNullable<VariantProps<typeof queueBoardVariants>['variant']>

export interface QueueBoardProps
  extends Omit<ComponentProps<'section'>, 'title'>, VariantProps<typeof queueBoardVariants> {
  tickets: QueueTicket[]
  /**
   * Stations to show a "now serving" panel for, in this order. Defaults to the stations of
   * the called tickets; a station without a called ticket shows "No ticket is being called".
   */
  stations?: string[]
  /** Also list the done and skipped tickets. */
  showDone?: boolean
  title?: ReactNode
}

const calledStatuses: QueueStatus[] = ['called', 'in-progress']

/**
 * A waiting-room display: the ticket now being served at each station in large type, then
 * the waiting numbers in issue order with a count. Numbers only; never a name.
 */
export function QueueBoard({
  tickets,
  stations,
  showDone = false,
  title = queueBoardLabel.title,
  variant,
  dense,
  className,
  ...props
}: QueueBoardProps) {
  const look: QueueBoardVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const sorted = sortQueue(tickets)
  const called = sorted.filter((t) => calledStatuses.includes(t.status))
  const waiting = sorted.filter((t) => t.status === 'waiting')
  const finished = sorted.filter((t) => t.status === 'done' || t.status === 'skipped')
  const stationList =
    stations ?? Array.from(new Set(called.map((t) => t.station ?? queueBoardLabel.unassigned)))
  const panels = stationList.map((station) => ({
    station,
    ticket: called.find((t) => (t.station ?? queueBoardLabel.unassigned) === station),
  }))
  const unlisted = called.filter(
    (t) => !stationList.includes(t.station ?? queueBoardLabel.unassigned),
  )

  const number = (ticket: QueueTicket) => (
    <span className={cn('font-semibold tabular-nums', isDense ? 'text-3xl' : 'text-6xl')}>
      {ticket.number}
    </span>
  )

  return (
    <section
      data-slot="queue-board"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-labelledby={`${id}-title`}
      className={cn(queueBoardVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <h2
        id={`${id}-title`}
        className={cn('leading-tight font-semibold', isDense ? 'text-lg' : 'text-2xl')}
      >
        {title}
      </h2>

      <section
        aria-labelledby={`${id}-serving`}
        aria-live="polite"
        aria-atomic="true"
        className="flex flex-col gap-3"
      >
        <h3
          id={`${id}-serving`}
          className="text-muted-foreground text-xs font-semibold tracking-wider uppercase"
        >
          {queueBoardLabel.nowServing}
        </h3>
        {panels.length === 0 && unlisted.length === 0 ? (
          <p className="text-muted-foreground">{queueBoardLabel.nobodyCalled}</p>
        ) : (
          <ul
            className={cn(
              'grid gap-3',
              isDense
                ? 'grid-cols-[repeat(auto-fill,minmax(10rem,1fr))]'
                : 'grid-cols-[repeat(auto-fill,minmax(14rem,1fr))]',
            )}
          >
            {panels.map(({ station, ticket }) => (
              <li
                key={station}
                data-status={ticket?.status}
                className={cn(
                  'flex flex-col gap-1 rounded-xl border',
                  isDense ? 'p-3' : 'p-5',
                  ticket && 'border-primary bg-primary/5',
                )}
              >
                <span className={cn('font-medium', isDense ? 'text-sm' : 'text-lg')}>
                  {station}
                </span>
                {ticket ? (
                  <>
                    {number(ticket)}
                    <span className="text-muted-foreground text-sm">
                      {queueStatusLabel[ticket.status]}
                      {ticket.lane ? ` · ${ticket.lane}` : ''}
                    </span>
                  </>
                ) : (
                  <span className="text-muted-foreground text-sm">
                    {queueBoardLabel.nobodyCalled}
                  </span>
                )}
              </li>
            ))}
            {unlisted.map((ticket) => (
              <li
                key={ticket.id ?? ticket.number}
                data-status={ticket.status}
                className={cn(
                  'border-primary bg-primary/5 flex flex-col gap-1 rounded-xl border',
                  isDense ? 'p-3' : 'p-5',
                )}
              >
                <span className={cn('font-medium', isDense ? 'text-sm' : 'text-lg')}>
                  {ticket.station ?? queueBoardLabel.unassigned}
                </span>
                {number(ticket)}
                <span className="text-muted-foreground text-sm">
                  {queueStatusLabel[ticket.status]}
                  {ticket.lane ? ` · ${ticket.lane}` : ''}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby={`${id}-waiting`} className="flex flex-col gap-3">
        <h3
          id={`${id}-waiting`}
          className="text-muted-foreground flex items-baseline gap-2 text-xs font-semibold tracking-wider uppercase"
        >
          {queueBoardLabel.waiting}
          <span className="text-foreground font-normal normal-case tracking-normal">
            {queueBoardLabel.waitingCount(waiting.length)}
          </span>
        </h3>
        {waiting.length === 0 ? (
          <p className="text-muted-foreground">{queueBoardLabel.nobodyWaiting}</p>
        ) : (
          <ol className="flex flex-wrap gap-2">
            {waiting.map((ticket) => (
              <li
                key={ticket.id ?? ticket.number}
                data-status={ticket.status}
                className={cn(
                  'bg-muted flex items-baseline gap-2 rounded-lg px-3 py-1.5 font-semibold tabular-nums',
                  isDense ? 'text-base' : 'text-2xl',
                )}
              >
                {ticket.number}
                {ticket.lane ? (
                  <span className="text-muted-foreground text-xs font-normal">{ticket.lane}</span>
                ) : null}
              </li>
            ))}
          </ol>
        )}
      </section>

      {showDone && finished.length > 0 ? (
        <section aria-labelledby={`${id}-finished`} className="flex flex-col gap-3">
          <h3
            id={`${id}-finished`}
            className="text-muted-foreground text-xs font-semibold tracking-wider uppercase"
          >
            {queueBoardLabel.finished}
          </h3>
          <ul className="text-muted-foreground flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {finished.map((ticket) => (
              <li key={ticket.id ?? ticket.number} data-status={ticket.status}>
                <span className="tabular-nums">{ticket.number}</span>{' '}
                <span>({queueStatusLabel[ticket.status]})</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </section>
  )
}
