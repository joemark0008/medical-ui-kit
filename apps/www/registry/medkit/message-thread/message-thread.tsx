import {
  useId,
  useState,
  type ComponentProps,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Paperclip, SendHorizontal, TriangleAlert } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import {
  formatDate,
  formatTime,
  groupMessagesByDay,
  initials,
  messageStatusLabel,
  type Message,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the clinic's voice or language.
 */
export const messageThreadLabel = {
  title: 'Messages',
  empty: 'No messages yet',
  message: 'Message',
  messageHint: 'Enter sends, Shift+Enter starts a new line.',
  send: 'Send',
  sending: 'Sending…',
  failed: 'Your message was not sent. Please try again.',
  attachments: 'Attachments',
  you: 'You',
} as const

/**
 * Looks of the thread. A variant changes the frame only: messages, words and behaviour are
 * the same in every one. To add a look, add a key here.
 */
export const messageThreadVariants = cva('flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border shadow-sm',
      /** No frame, no surface: for a page section or a side panel. */
      plain: '',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border',
    },
    /** Smaller type and tighter bubbles. */
    dense: {
      true: 'text-sm [&_[data-slot=message-thread-list]]:gap-2 [&_[data-slot=message-thread-body]]:px-2.5 [&_[data-slot=message-thread-body]]:py-1.5',
      false:
        '[&_[data-slot=message-thread-list]]:gap-3 [&_[data-slot=message-thread-body]]:px-3.5 [&_[data-slot=message-thread-body]]:py-2',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type MessageThreadVariant = NonNullable<
  VariantProps<typeof messageThreadVariants>['variant']
>

export interface MessageThreadProps
  extends Omit<ComponentProps<'section'>, 'title'>, VariantProps<typeof messageThreadVariants> {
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

/**
 * A secure conversation: messages grouped by day in time order, the viewer's own on the right
 * with their status in words, attachments as links, and a composer when `onSend` is given.
 */
export function MessageThread({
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
}: MessageThreadProps) {
  const look: MessageThreadVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const groups = groupMessagesByDay(messages, timeZone)

  return (
    <section
      data-slot="message-thread"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-labelledby={`${id}-title`}
      className={cn(messageThreadVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <h2
        id={`${id}-title`}
        className={cn(
          'border-b leading-tight font-semibold',
          isDense ? 'px-3 py-2 text-sm' : 'px-4 py-3 text-base',
        )}
      >
        {title}
      </h2>

      <div
        data-slot="message-thread-list"
        role="log"
        aria-labelledby={`${id}-title`}
        className={cn('flex flex-col overflow-y-auto', isDense ? 'p-3' : 'p-4')}
        style={maxHeight !== undefined ? { maxHeight } : undefined}
      >
        {groups.length === 0 ? (
          <p className="text-muted-foreground py-6 text-center text-sm">{emptyMessage}</p>
        ) : (
          groups.map((group) => (
            <div key={group.day} className="flex flex-col gap-2">
              <h3 className="text-muted-foreground py-1 text-center text-xs font-semibold tracking-wider uppercase">
                {formatDate(group.day, locale)}
              </h3>
              {group.messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                  timeZone={timeZone}
                  locale={locale}
                  dense={isDense}
                />
              ))}
            </div>
          ))
        )}
      </div>

      {onSend ? <MessageThreadComposer onSend={onSend} dense={isDense} /> : null}
    </section>
  )
}

export interface MessageThreadComposerProps {
  /** A promise drives the sending state, a rejection the failed one. */
  onSend: (body: string) => void | Promise<void>
  dense?: boolean
  className?: string
}

/**
 * The thread's composer: Enter sends, Shift+Enter breaks a line, the button is disabled while
 * empty and busy while sending, and a failure is reported in words. Shared with the designs.
 */
export function MessageThreadComposer({
  onSend,
  dense = false,
  className,
}: MessageThreadComposerProps) {
  const id = useId()
  const [draft, setDraft] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')
  const sending = status === 'sending'
  const canSend = draft.trim().length > 0 && !sending

  async function send() {
    if (!canSend) return
    const body = draft.trim()
    setStatus('sending')
    try {
      await onSend(body)
      setDraft('')
      setStatus('idle')
    } catch {
      setStatus('error')
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void send()
  }

  function keyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault()
      void send()
    }
  }

  return (
    <form
      data-slot="message-thread-composer"
      aria-label={messageThreadLabel.send}
      onSubmit={submit}
      className={cn('flex flex-col gap-2 border-t', dense ? 'p-3' : 'p-4', className)}
    >
      {status === 'error' ? (
        <p role="alert" className="text-destructive flex items-start gap-2 text-sm">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {messageThreadLabel.failed}
        </p>
      ) : null}
      <label htmlFor={`${id}-draft`} className="sr-only">
        {messageThreadLabel.message}
      </label>
      <Textarea
        id={`${id}-draft`}
        name="message"
        rows={dense ? 2 : 3}
        value={draft}
        disabled={sending}
        aria-describedby={`${id}-hint`}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={keyDown}
        className="resize-none"
      />
      <div className="flex items-center justify-between gap-3">
        <p id={`${id}-hint`} className="text-muted-foreground text-xs">
          {messageThreadLabel.messageHint}
        </p>
        <Button
          type="submit"
          size={dense ? 'sm' : 'default'}
          disabled={!canSend}
          aria-busy={sending || undefined}
        >
          {sending ? messageThreadLabel.sending : messageThreadLabel.send}
          <SendHorizontal aria-hidden="true" data-icon="inline-end" />
        </Button>
      </div>
    </form>
  )
}

function MessageBubble({
  message,
  timeZone,
  locale,
  dense,
}: {
  message: Message
  timeZone?: string
  locale?: string
  dense: boolean
}) {
  const mine = Boolean(message.mine)
  const author = mine ? messageThreadLabel.you : message.author.name
  return (
    <article
      data-mine={mine || undefined}
      aria-label={`${author}, ${formatTime(message.sentAt, locale, timeZone)}`}
      className={cn('flex max-w-[85%] gap-2', mine ? 'self-end flex-row-reverse' : 'self-start')}
    >
      {mine ? null : (
        <Avatar className={dense ? 'size-6' : 'size-8'}>
          {message.author.avatarUrl ? <AvatarImage src={message.author.avatarUrl} alt="" /> : null}
          <AvatarFallback className="text-xs">{initials(message.author.name)}</AvatarFallback>
        </Avatar>
      )}
      <div className={cn('flex min-w-0 flex-col gap-1', mine && 'items-end')}>
        <p className="text-muted-foreground flex flex-wrap items-baseline gap-x-2 text-xs">
          <span className="text-foreground font-medium">{author}</span>
          {message.author.role && !mine ? <span>{message.author.role}</span> : null}
          <time dateTime={new Date(message.sentAt).toISOString()}>
            {formatTime(message.sentAt, locale, timeZone)}
          </time>
        </p>
        <div
          data-slot="message-thread-body"
          className={cn(
            'rounded-xl whitespace-pre-line',
            mine
              ? 'bg-primary text-primary-foreground rounded-tr-sm'
              : 'bg-muted text-foreground rounded-tl-sm',
          )}
        >
          {message.body}
        </div>
        {message.attachments?.length ? (
          <ul aria-label={messageThreadLabel.attachments} className="flex flex-col gap-1">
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
        {mine && message.status ? (
          <p
            data-status={message.status}
            className={cn(
              'text-xs',
              message.status === 'failed' ? 'text-destructive' : 'text-muted-foreground',
            )}
          >
            {messageStatusLabel[message.status]}
          </p>
        ) : null}
      </div>
    </article>
  )
}
