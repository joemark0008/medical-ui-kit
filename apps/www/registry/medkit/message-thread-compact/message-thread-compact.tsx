import { useId, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Paperclip, TriangleAlert } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { MessageThreadComposer, messageThreadLabel } from '@/components/message-thread'
import {
  formatDate,
  formatTime,
  groupMessagesByDay,
  initials,
  messageStatusLabel,
  type Message,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Message Thread, compact design: the same `Message` records and props as `message-thread`,
 * read like an email client. Messages are stacked full width (no left/right bubbles), each
 * with a header line of author, role, time and status in words and the body under it, grouped
 * by day. The composer and its callbacks are the base's.
 */

/** Looks of the compact thread. A variant changes the surface only. */
export const messageThreadCompactVariants = cva('flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border shadow-sm',
      /** No frame, no surface: for a page section or a side panel. */
      plain: '',
      /** Quiet muted panel. */
      muted: 'bg-muted/50 rounded-xl',
    },
    /** Smaller type and tighter rows. */
    dense: {
      true: 'text-sm',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type MessageThreadCompactVariant = NonNullable<
  VariantProps<typeof messageThreadCompactVariants>['variant']
>

export interface MessageThreadCompactProps
  extends
    Omit<ComponentProps<'section'>, 'title'>,
    VariantProps<typeof messageThreadCompactVariants> {
  messages: Message[]
  /** Shows the composer; a promise drives the sending state, a rejection the failed one. */
  onSend?: (body: string) => void | Promise<void>
  title?: ReactNode
  /** Zone the day headings and times are shown in; defaults to the viewer's. */
  timeZone?: string
  locale?: string
  /** Height of the scrolling message area, any CSS length. Defaults to no limit. */
  maxHeight?: string | number
  /** Shown when there are no messages. */
  emptyMessage?: ReactNode
}

export function MessageThreadCompact({
  messages,
  onSend,
  title = messageThreadLabel.title,
  timeZone,
  locale,
  maxHeight,
  emptyMessage = messageThreadLabel.empty,
  variant,
  dense,
  className,
  ...props
}: MessageThreadCompactProps) {
  const look: MessageThreadCompactVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const groups = groupMessagesByDay(messages, timeZone)
  const pad = isDense ? 'px-3' : 'px-4'

  return (
    <section
      data-slot="message-thread-compact"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-labelledby={`${id}-title`}
      className={cn(messageThreadCompactVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <h2
        id={`${id}-title`}
        className={cn(
          'border-b leading-tight font-semibold',
          pad,
          isDense ? 'py-2 text-sm' : 'py-3 text-base',
        )}
      >
        {title}
      </h2>

      <div
        data-slot="message-thread-list"
        role="log"
        aria-labelledby={`${id}-title`}
        className="flex flex-col overflow-y-auto"
        style={maxHeight !== undefined ? { maxHeight } : undefined}
      >
        {groups.length === 0 ? (
          <p className="text-muted-foreground py-6 text-center text-sm">{emptyMessage}</p>
        ) : (
          groups.map((group) => (
            <div key={group.day} data-slot="message-thread-day" className="flex flex-col">
              <h3
                className={cn(
                  'text-muted-foreground bg-muted/60 border-b text-xs font-semibold tracking-wider uppercase',
                  pad,
                  isDense ? 'py-1' : 'py-1.5',
                )}
              >
                {formatDate(group.day, locale)}
              </h3>
              <div className="divide-border flex flex-col divide-y border-b last:border-b-0">
                {group.messages.map((message) => (
                  <MessageRow
                    key={message.id}
                    message={message}
                    timeZone={timeZone}
                    locale={locale}
                    dense={isDense}
                    pad={pad}
                  />
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {onSend ? <MessageThreadComposer onSend={onSend} dense={isDense} /> : null}
    </section>
  )
}

function MessageRow({
  message,
  timeZone,
  locale,
  dense,
  pad,
}: {
  message: Message
  timeZone?: string
  locale?: string
  dense: boolean
  pad: string
}) {
  const mine = Boolean(message.mine)
  const author = mine ? messageThreadLabel.you : message.author.name
  const time = formatTime(message.sentAt, locale, timeZone)
  const failed = message.status === 'failed'
  return (
    <article
      data-slot="message-thread-message"
      data-mine={mine || undefined}
      aria-label={`${author}, ${time}`}
      className={cn(
        'flex min-w-0 gap-3 border-s-2',
        mine ? 'border-s-primary/60' : 'border-s-transparent',
        pad,
        dense ? 'gap-2 py-2' : 'py-3',
      )}
    >
      <Avatar className={cn('shrink-0', dense ? 'size-6' : 'size-8')}>
        {message.author.avatarUrl ? <AvatarImage src={message.author.avatarUrl} alt="" /> : null}
        <AvatarFallback className="text-xs">{initials(message.author.name)}</AvatarFallback>
      </Avatar>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <header className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs">
          <span className="text-foreground text-sm font-semibold">{author}</span>
          {message.author.role ? (
            <span className="text-muted-foreground">{message.author.role}</span>
          ) : null}
          <span className="text-muted-foreground ms-auto flex items-baseline gap-2">
            <time dateTime={new Date(message.sentAt).toISOString()}>{time}</time>
            {message.status ? (
              <span
                data-status={message.status}
                className={cn(
                  'inline-flex items-center gap-1',
                  failed ? 'text-destructive font-medium' : 'text-muted-foreground',
                )}
              >
                {failed ? (
                  <TriangleAlert aria-hidden="true" className="size-3.5 self-center" />
                ) : null}
                {messageStatusLabel[message.status]}
              </span>
            ) : null}
          </span>
        </header>
        <div data-slot="message-thread-body" className="break-words whitespace-pre-line">
          {message.body}
        </div>
        {message.attachments?.length ? (
          <ul
            aria-label={messageThreadLabel.attachments}
            className="flex flex-wrap gap-x-4 gap-y-1"
          >
            {message.attachments.map((attachment) => (
              <li key={attachment.name} className="flex items-center gap-1.5 text-xs">
                <Paperclip aria-hidden="true" className="text-muted-foreground size-3.5" />
                {attachment.href ? (
                  <a href={attachment.href} className="text-primary underline underline-offset-4">
                    {attachment.name}
                  </a>
                ) : (
                  <span>{attachment.name}</span>
                )}
                {attachment.detail ? (
                  <span className="text-muted-foreground">{attachment.detail}</span>
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  )
}
