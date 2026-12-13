import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Search } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Input } from '@/components/ui/input'
import { groupFaq, ungroupedFaqTopic, type FaqEntry, type FaqGroup } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Copy. Edit here to match the site's voice or language.
 */
export const faqListCopy = {
  title: 'Frequently asked questions',
  searchLabel: 'Search questions',
  searchPlaceholder: 'Type a keyword',
  empty: 'No questions yet',
  noMatch: 'No questions match',
  /** "12 questions", "1 question". */
  count: (n: number) => `${n} ${n === 1 ? 'question' : 'questions'}`,
}

/**
 * Looks of the block. A variant changes surfaces, rules and spacing only; content, semantics
 * and behaviour are the same in every one. To add a look, add a key here.
 */
export const faqListVariants = cva('flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Rules between questions, no frame: the house default. */
      default: '',
      /** No rules at all. */
      plain: '[&_[data-slot=accordion-item]]:border-0',
      /** Framed card on the card surface. */
      card: 'bg-card text-card-foreground rounded-xl border shadow-sm',
    },
    dense: {
      true: 'gap-3',
      false: 'gap-5',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type FaqListVariant = NonNullable<VariantProps<typeof faqListVariants>['variant']>

export interface FaqListProps
  extends Omit<ComponentProps<'section'>, 'title'>, VariantProps<typeof faqListVariants> {
  entries: FaqEntry[]
  /** Heading; defaults to `faqListCopy.title`. */
  title?: ReactNode
  /** Short line under the heading. */
  note?: ReactNode
  /** Group entries under their `topic`. Defaults to true when any entry has a topic. */
  grouped?: boolean
  /** `single` (default) keeps one answer open at a time; `multiple` lets several stay open. */
  type?: 'single' | 'multiple'
  /** Entry open at first render; `#<id>` in the page address works the same way. */
  defaultOpenId?: string
  /** Controlled open entry (single type). */
  openId?: string
  onOpenChange?: (id: string | undefined) => void
  /** Adds a search box that filters questions and answers live. */
  searchable?: boolean
  headingLevel?: 2 | 3 | 4
}

export function FaqList({
  entries,
  title = faqListCopy.title,
  note,
  grouped,
  type = 'single',
  defaultOpenId,
  openId,
  onOpenChange,
  searchable = false,
  headingLevel = 2,
  variant,
  dense,
  className,
  ...props
}: FaqListProps) {
  const look: FaqListVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [query, setQuery] = useState('')
  const Heading = `h${headingLevel}` as const
  const GroupHeading = `h${Math.min(headingLevel + 1, 6)}` as 'h3' | 'h4' | 'h5'

  const matched = searchable ? filterFaq(entries, query) : entries
  const useGroups = grouped ?? entries.some((entry) => Boolean(entry.topic))
  const groups: FaqGroup[] = useGroups
    ? groupFaq(matched)
    : [{ topic: ungroupedFaqTopic, entries: matched }]

  const status =
    entries.length === 0
      ? faqListCopy.empty
      : matched.length === 0
        ? faqListCopy.noMatch
        : faqListCopy.count(matched.length)

  const accordionProps =
    type === 'single'
      ? ({
          type: 'single',
          collapsible: true,
          defaultValue: openId === undefined ? defaultOpenId : undefined,
          value: openId,
          onValueChange: onOpenChange
            ? (value: string) => onOpenChange(value || undefined)
            : undefined,
        } as const)
      : ({
          type: 'multiple',
          defaultValue: defaultOpenId ? [defaultOpenId] : undefined,
        } as const)

  return (
    <section
      data-slot="faq-list"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-labelledby={`${id}-title`}
      className={cn(
        faqListVariants({ variant: look, dense: isDense }),
        look === 'card' && (isDense ? 'p-4' : 'p-6'),
        className,
      )}
      {...props}
    >
      <div className="flex flex-col gap-1">
        <Heading
          id={`${id}-title`}
          className={cn('font-semibold tracking-tight', isDense ? 'text-lg' : 'text-xl')}
        >
          {title}
        </Heading>
        {note ? <p className="text-muted-foreground text-sm">{note}</p> : null}
      </div>

      {searchable ? (
        <div className="relative">
          <label htmlFor={`${id}-search`} className="sr-only">
            {faqListCopy.searchLabel}
          </label>
          <Search
            aria-hidden="true"
            className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2"
          />
          <Input
            id={`${id}-search`}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={faqListCopy.searchPlaceholder}
            className="pl-8"
          />
        </div>
      ) : null}

      <p role="status" className="text-muted-foreground text-xs">
        {status}
      </p>

      {matched.length > 0 ? (
        <div className={cn('flex flex-col', isDense ? 'gap-3' : 'gap-5')}>
          {groups.map((group) => (
            <div key={group.topic} className="flex flex-col gap-1">
              {useGroups ? (
                <GroupHeading className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                  {group.topic}
                </GroupHeading>
              ) : null}
              <Accordion {...accordionProps}>
                {group.entries.map((entry) => (
                  <AccordionItem
                    key={entry.id}
                    id={entry.id}
                    value={entry.id}
                    className="scroll-mt-20"
                  >
                    <AccordionTrigger className={cn(isDense ? 'py-1.5 text-sm' : 'py-3 text-base')}>
                      {entry.question}
                    </AccordionTrigger>
                    <AccordionContent className={cn('text-muted-foreground', isDense && 'text-sm')}>
                      {entry.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  )
}

function fold(value: string): string {
  return value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

/** Entries whose question, answer or topic contain every word of `query`. */
export function filterFaq<T extends FaqEntry>(entries: T[], query: string): T[] {
  const terms = fold(query).split(/\s+/).filter(Boolean)
  if (terms.length === 0) return entries
  return entries.filter((entry) => {
    const haystack = fold([entry.question, entry.answer, entry.topic].filter(Boolean).join(' '))
    return terms.every((term) => haystack.includes(term))
  })
}
