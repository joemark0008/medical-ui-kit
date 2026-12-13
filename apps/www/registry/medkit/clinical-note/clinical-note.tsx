import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ChevronDown, ChevronUp, CircleCheck, PenLine } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import {
  formatDateTime,
  noteKindLabel,
  noteStatusLabel,
  type ClinicalNoteRecord,
  type NoteSection,
  type NoteStatus,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Words live in `@/lib/medkit`; the tones are here. A draft is abnormal (it must
 * not be read as the record), signed is normal, amended is neutral; each is always a word.
 */
export type NoteStatusTone = 'abnormal' | 'normal' | 'neutral'

export const noteStatusTone: Record<NoteStatus, NoteStatusTone> = {
  draft: 'abnormal',
  signed: 'normal',
  amended: 'neutral',
}

/** Badge classes per tone, shared with the compact design. */
export const noteStatusToneClass: Record<NoteStatusTone, string> = {
  abnormal: 'border-medkit-abnormal/40 bg-medkit-abnormal-soft text-medkit-abnormal',
  normal: 'border-medkit-normal/40 bg-medkit-normal-soft text-medkit-normal',
  neutral: '',
}

/**
 * Looks of the note. A variant changes the frame only: header, sections, words and behaviour
 * are the same in every one. To add a look, add a key here.
 */
export const clinicalNoteVariants = cva('flex min-w-0 flex-col rounded-xl', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground ring-foreground/10 ring-1',
      /** No frame, no surface: for a sheet, a print view or a page that is the note. */
      plain: '',
      /** Ring only, no surface fill. */
      outline: 'ring-foreground/10 ring-1',
    },
    /** Tighter spacing, one-line header, smaller text: for note lists and side panels. */
    dense: {
      true: 'gap-2 p-3 text-sm',
      false: 'gap-4 p-4 sm:p-5',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type ClinicalNoteVariant = NonNullable<VariantProps<typeof clinicalNoteVariants>['variant']>

/** Paragraphs of a section body: blank lines split, single line breaks are kept. */
export function noteParagraphs(body: string): string[] {
  return body
    .replace(/\r\n?/g, '\n')
    .split(/\n[ \t]*\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
}

export interface NoteSectionBlockProps extends ComponentProps<'section'> {
  section: NoteSection
  dense?: boolean
}

/** One section: a heading and its paragraphs. */
export function NoteSectionBlock({
  section,
  dense = false,
  className,
  ...props
}: NoteSectionBlockProps) {
  const headingId = useId()
  const paragraphs = noteParagraphs(section.body)
  return (
    <section
      aria-labelledby={headingId}
      data-slot="note-section"
      className={cn('flex min-w-0 flex-col', dense ? 'gap-1' : 'gap-1.5', className)}
      {...props}
    >
      <h4
        id={headingId}
        className="text-muted-foreground text-[11px] font-semibold tracking-[0.08em] uppercase"
      >
        {section.heading}
      </h4>
      {paragraphs.length ? (
        paragraphs.map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))
      ) : (
        <p className="text-muted-foreground">No content</p>
      )}
    </section>
  )
}

export interface ClinicalNoteProps
  extends Omit<ComponentProps<'article'>, 'title'>, VariantProps<typeof clinicalNoteVariants> {
  note: ClinicalNoteRecord
  timeZone?: string
  /** Offer a "Show less" / "Show note" control that hides the sections. */
  collapsible?: boolean
  /** Start collapsed (with `collapsible`). */
  defaultCollapsed?: boolean
  /** Rendered at the end of the header. */
  actions?: ReactNode
  loading?: boolean
}

export function ClinicalNote({
  note,
  timeZone,
  collapsible = false,
  defaultCollapsed = false,
  actions,
  loading = false,
  variant,
  dense,
  className,
  ...props
}: ClinicalNoteProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed)
  const titleId = useId()
  const bodyId = useId()
  const look: ClinicalNoteVariant = variant ?? 'default'
  const isDense = dense ?? false
  const rootClass = cn(clinicalNoteVariants({ variant: look, dense: isDense }), className)

  if (loading) {
    return (
      <article
        data-slot="clinical-note"
        data-variant={look}
        data-dense={isDense || undefined}
        aria-busy="true"
        aria-label="Loading note"
        className={rootClass}
        {...props}
      >
        <div className="flex flex-col gap-2">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-3 w-64" />
        </div>
        <div className="flex flex-col gap-2">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </article>
    )
  }

  const title = note.title || noteKindLabel[note.kind ?? 'other']
  const when = formatDateTime(note.authoredAt, 'en-GB', timeZone)
  const byline = [note.author, note.authorRole].filter(Boolean).join(', ')
  const status = note.status
  const signLine = (() => {
    if (status === 'signed' && note.signedAt)
      return `Signed ${formatDateTime(note.signedAt, 'en-GB', timeZone)}`
    if (status === 'amended' && note.amendedAt)
      return `Amended ${formatDateTime(note.amendedAt, 'en-GB', timeZone)}`
    return null
  })()
  const cosignLine = note.cosigner
    ? [
        'Cosigned by',
        note.cosigner,
        note.cosignedAt ? formatDateTime(note.cosignedAt, 'en-GB', timeZone) : null,
      ]
        .filter(Boolean)
        .join(' ')
    : null
  const open = !collapsible || !collapsed

  return (
    <article
      aria-labelledby={titleId}
      data-slot="clinical-note"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={status}
      data-collapsed={collapsible && collapsed ? 'true' : undefined}
      className={rootClass}
      {...props}
    >
      <header className="flex min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 id={titleId} className={cn('leading-tight font-semibold', !isDense && 'text-base')}>
              {title}
            </h3>
            {note.title && note.kind ? (
              <span className="text-muted-foreground text-xs">{noteKindLabel[note.kind]}</span>
            ) : null}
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
          </div>
          <p className="text-muted-foreground text-xs">
            {[byline, when].filter(Boolean).join(' · ')}
          </p>
          {!isDense && (signLine || cosignLine) ? (
            <p className="text-muted-foreground text-xs">
              {[signLine, cosignLine].filter(Boolean).join(' · ')}
            </p>
          ) : null}
          {!isDense && note.tags?.length ? (
            <div className="mt-1 flex flex-wrap gap-1">
              {note.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="h-5 px-1.5 text-[11px]">
                  {tag}
                </Badge>
              ))}
            </div>
          ) : null}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {actions}
          {collapsible ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-expanded={open}
              aria-controls={bodyId}
              onClick={() => setCollapsed((v) => !v)}
            >
              {open ? 'Show less' : 'Show note'}
              {open ? (
                <ChevronUp aria-hidden="true" data-icon="inline-end" />
              ) : (
                <ChevronDown aria-hidden="true" data-icon="inline-end" />
              )}
            </Button>
          ) : null}
        </div>
      </header>
      {open ? (
        <div
          id={bodyId}
          data-slot="note-body"
          className={cn('flex min-w-0 flex-col', isDense ? 'gap-2' : 'gap-4')}
        >
          {note.sections.length ? (
            note.sections.map((section, index) => (
              <NoteSectionBlock
                key={section.id ?? `${section.heading}-${index}`}
                section={section}
                dense={isDense}
              />
            ))
          ) : (
            <p className="text-muted-foreground">No content</p>
          )}
        </div>
      ) : null}
    </article>
  )
}
