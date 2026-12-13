import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ChevronDown, ChevronUp, CircleCheck, PenLine } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { noteParagraphs, noteStatusTone, noteStatusToneClass } from '@/components/clinical-note'
import {
  formatDateTime,
  noteKindLabel,
  noteStatusLabel,
  toDate,
  type ClinicalNoteRecord,
  type NoteSection,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Clinical Note, compact design: the same `ClinicalNoteRecord` as `clinical-note`, for note
 * lists and side panels. One header line (title or kind, author and role, time, the status
 * word), the sections as a summary (heading and first line each) that "Show full note"
 * expands in place, and the signing lines at the end.
 */

/** Looks of the compact note. A variant changes the surface only. */
export const clinicalNoteCompactVariants = cva('@container/note flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground ring-foreground/10 rounded-xl ring-1',
      /** No frame: rows of a note list, separated by the list. */
      plain: '',
      /** Quiet muted panel for a side panel or drawer. */
      muted: 'bg-muted/50 rounded-lg',
    },
    /** Tighter spacing and smaller text. */
    dense: {
      true: 'gap-1.5 p-2.5 text-xs',
      false: 'gap-2.5 p-3.5 text-sm',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type ClinicalNoteCompactVariant = NonNullable<
  VariantProps<typeof clinicalNoteCompactVariants>['variant']
>

/** First non-empty line of a section body, and whether anything follows it. */
export function noteFirstLine(body: string): { line: string; more: boolean } {
  const lines = body
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
  return { line: lines[0] ?? '', more: lines.length > 1 }
}

export interface ClinicalNoteCompactProps
  extends
    Omit<ComponentProps<'article'>, 'title'>,
    VariantProps<typeof clinicalNoteCompactVariants> {
  note: ClinicalNoteRecord
  timeZone?: string
  /** Offer "Show full note" / "Show summary". Default true; false always shows the full note. */
  collapsible?: boolean
  /** Start on the summary (with `collapsible`). Default true. */
  defaultCollapsed?: boolean
  /** Rendered at the end of the header line. */
  actions?: ReactNode
  loading?: boolean
}

function SectionRow({ section, full }: { section: NoteSection; full: boolean }) {
  const paragraphs = noteParagraphs(section.body)
  const { line, more } = noteFirstLine(section.body)
  return (
    <div
      data-slot="note-section"
      className="grid min-w-0 grid-cols-1 gap-x-3 gap-y-0.5 @md/note:grid-cols-[7.5rem_minmax(0,1fr)]"
    >
      <dt className="text-muted-foreground pt-px text-[11px] font-semibold tracking-[0.08em] uppercase">
        {section.heading}
      </dt>
      <dd className="flex min-w-0 flex-col gap-1.5">
        {!paragraphs.length ? (
          <span className="text-muted-foreground">No content</span>
        ) : full ? (
          paragraphs.map((paragraph, index) => (
            <p key={index} className="whitespace-pre-line">
              {paragraph}
            </p>
          ))
        ) : (
          <p className="line-clamp-2">
            {line}
            {more ? <span aria-hidden="true"> …</span> : null}
          </p>
        )}
      </dd>
    </div>
  )
}

export function ClinicalNoteCompact({
  note,
  timeZone,
  collapsible = true,
  defaultCollapsed = true,
  actions,
  loading = false,
  variant,
  dense,
  className,
  ...props
}: ClinicalNoteCompactProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed)
  const titleId = useId()
  const bodyId = useId()
  const look: ClinicalNoteCompactVariant = variant ?? 'default'
  const isDense = dense ?? false
  const rootClass = cn(clinicalNoteCompactVariants({ variant: look, dense: isDense }), className)

  if (loading) {
    return (
      <article
        data-slot="clinical-note-compact"
        data-variant={look}
        data-dense={isDense || undefined}
        aria-busy="true"
        aria-label="Loading note"
        className={rootClass}
        {...props}
      >
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-5/6" />
      </article>
    )
  }

  const title = note.title || noteKindLabel[note.kind ?? 'other']
  const byline = [note.author, note.authorRole].filter(Boolean).join(', ')
  const when = formatDateTime(note.authoredAt, 'en-GB', timeZone)
  const status = note.status
  const signLine =
    status === 'signed' && note.signedAt
      ? `Signed ${formatDateTime(note.signedAt, 'en-GB', timeZone)}`
      : status === 'amended' && note.amendedAt
        ? `Amended ${formatDateTime(note.amendedAt, 'en-GB', timeZone)}`
        : null
  const cosignLine = note.cosigner
    ? [
        'Cosigned by',
        note.cosigner,
        note.cosignedAt ? formatDateTime(note.cosignedAt, 'en-GB', timeZone) : null,
      ]
        .filter(Boolean)
        .join(' ')
    : null
  const hasMore = note.sections.some((s) => {
    const { more } = noteFirstLine(s.body)
    return more
  })
  const canToggle = collapsible && hasMore
  const full = !collapsible || !collapsed

  return (
    <article
      aria-labelledby={titleId}
      data-slot="clinical-note-compact"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={status}
      data-collapsed={collapsible && collapsed ? 'true' : undefined}
      className={rootClass}
      {...props}
    >
      <header className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
        <h3 id={titleId} className="leading-tight font-semibold">
          {title}
        </h3>
        {note.title && note.kind ? (
          <span className="text-muted-foreground text-xs">{noteKindLabel[note.kind]}</span>
        ) : null}
        <span data-slot="note-byline" className="text-muted-foreground min-w-0 text-xs">
          {byline ? <span>{byline}</span> : null}
          {byline ? <span aria-hidden="true"> · </span> : null}
          <time dateTime={toDate(note.authoredAt).toISOString()}>{when}</time>
        </span>
        <span className="ms-auto flex shrink-0 items-center gap-1">
          {status ? (
            <Badge
              variant="outline"
              data-slot="note-status"
              className={cn(
                'h-5 gap-1 px-1.5 text-[11px] font-semibold',
                noteStatusToneClass[noteStatusTone[status]],
              )}
            >
              {status === 'signed' ? (
                <CircleCheck aria-hidden="true" />
              ) : status === 'draft' ? (
                <PenLine aria-hidden="true" />
              ) : null}
              {noteStatusLabel[status]}
            </Badge>
          ) : null}
          {actions}
        </span>
      </header>

      {note.sections.length ? (
        <dl
          id={bodyId}
          data-slot={full ? 'note-body' : 'note-summary'}
          className={cn('flex min-w-0 flex-col', isDense ? 'gap-1' : 'gap-1.5')}
        >
          {note.sections.map((section, index) => (
            <SectionRow
              key={section.id ?? `${section.heading}-${index}`}
              section={section}
              full={full}
            />
          ))}
        </dl>
      ) : (
        <p className="text-muted-foreground">No content</p>
      )}

      {canToggle ? (
        <div>
          <Button
            type="button"
            variant="link"
            size="sm"
            className="h-auto px-0"
            aria-expanded={full}
            aria-controls={bodyId}
            onClick={() => setCollapsed((v) => !v)}
          >
            {full ? 'Show summary' : 'Show full note'}
            {full ? (
              <ChevronUp aria-hidden="true" data-icon="inline-end" />
            ) : (
              <ChevronDown aria-hidden="true" data-icon="inline-end" />
            )}
          </Button>
        </div>
      ) : null}

      {signLine || cosignLine || note.tags?.length ? (
        <footer
          data-slot="note-signing"
          className="text-muted-foreground border-border flex flex-wrap items-center gap-x-2 gap-y-1 border-t pt-2 text-xs"
        >
          {signLine ? <span>{signLine}</span> : null}
          {cosignLine ? <span>{cosignLine}</span> : null}
          {note.tags?.length ? (
            <span className="flex flex-wrap gap-1">
              {note.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="h-5 px-1.5 text-[11px]">
                  {tag}
                </Badge>
              ))}
            </span>
          ) : null}
        </footer>
      ) : null}
    </article>
  )
}
