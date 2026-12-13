import { useEffect, useId, useState, type KeyboardEvent } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Search } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { faqListCopy, filterFaq, type FaqListProps } from '@/components/faq-list'
import { groupFaq, ungroupedFaqTopic, type FaqEntry, type FaqGroup } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * FAQ List, tabs design: the same `FaqEntry` records as `faq-list`, with the topics as shadcn
 * tabs (above the answers, or a side list with `orientation="vertical"`) and the questions of
 * the chosen topic as an accordion. A `#<id>` in the page address, `defaultOpenId` or `openId`
 * picks the entry's topic and opens it; the search box filters every topic at once and each
 * tab says how many of its questions match.
 */

/*
 * Copy. Edit here to match the site's voice or language.
 */
export const faqListTabsCopy = {
  ...faqListCopy,
  topics: 'Topics',
}

/**
 * Looks of the block. A variant changes surfaces, rules and spacing only; content, semantics
 * and behaviour are the same in every one. The root carries `data-variant` and `data-dense`.
 * To add a look, add a key here.
 */
export const faqListTabsVariants = cva('@container/faq flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Pill tabs and rules between questions, no frame: the house default. */
      default: '',
      /** Underlined tabs and no rules between questions. */
      plain: '[&_[data-slot=accordion-item]]:border-0',
      /** Framed card on the card surface. */
      card: 'bg-card text-card-foreground rounded-xl border shadow-sm',
    },
    dense: {
      true: 'gap-3',
      false: 'gap-5',
    },
  },
  compoundVariants: [
    { variant: 'card', dense: true, className: 'p-4' },
    { variant: 'card', dense: false, className: 'p-6' },
  ],
  defaultVariants: { variant: 'default', dense: false },
})

export type FaqListTabsVariant = NonNullable<VariantProps<typeof faqListTabsVariants>['variant']>

export interface FaqListTabsProps
  extends Omit<FaqListProps, 'variant' | 'dense'>, VariantProps<typeof faqListTabsVariants> {
  /**
   * `horizontal` (default) puts the topics above the answers as tabs; `vertical` makes them a
   * side list on wide containers (stacked above the answers on narrow ones).
   */
  orientation?: 'horizontal' | 'vertical'
}

/**
 * The stock shadcn `Tabs` does not hand `orientation` to Radix, so its roving focus only knows
 * Left/Right. A side list also answers Up/Down; focusing a tab selects it, as Radix does.
 */
function moveWithUpDown(event: KeyboardEvent<HTMLDivElement>) {
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
  const tabs = Array.from(
    event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]:not([disabled])'),
  )
  const at = tabs.indexOf(event.target as HTMLElement)
  if (at === -1) return
  event.preventDefault()
  const step = event.key === 'ArrowDown' ? 1 : -1
  tabs[(at + step + tabs.length) % tabs.length]?.focus()
}

function hashId(): string | undefined {
  if (typeof window === 'undefined') return undefined
  const raw = window.location.hash.slice(1)
  if (!raw) return undefined
  try {
    return decodeURIComponent(raw)
  } catch {
    return raw
  }
}

export function FaqListTabs({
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
  orientation = 'horizontal',
  variant,
  dense,
  className,
  ...props
}: FaqListTabsProps) {
  const look: FaqListTabsVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const Heading = `h${headingLevel}` as const
  const [query, setQuery] = useState('')

  const known = (entryId: string | undefined) =>
    entryId !== undefined && entries.some((entry) => entry.id === entryId)

  // The address wins over defaultOpenId, as a deep link is the reader's own choice.
  const [initialId] = useState(() => {
    const fromHash = hashId()
    return known(fromHash) ? fromHash : defaultOpenId
  })
  const [openSingle, setOpenSingle] = useState<string | undefined>(initialId)
  const [openMany, setOpenMany] = useState<string[]>(initialId ? [initialId] : [])

  const topicOf = (entryId: string | undefined) => {
    const entry = entries.find((item) => item.id === entryId)
    return entry ? (entry.topic ?? ungroupedFaqTopic) : undefined
  }
  const [tab, setTab] = useState<string | undefined>(() => topicOf(openId ?? initialId))

  const open = (entryId: string) => {
    setTab(topicOf(entryId))
    if (type === 'multiple') setOpenMany((ids) => (ids.includes(entryId) ? ids : [...ids, entryId]))
    else {
      setOpenSingle(entryId)
      onOpenChange?.(entryId)
    }
  }

  // Follow `#id` links clicked while the page is open, then bring the question into view.
  useEffect(() => {
    const onHash = () => {
      const target = hashId()
      if (!target || !entries.some((entry) => entry.id === target)) return
      open(target)
      requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView?.())
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  })

  // A deep link on first load: the answer was hidden in a tab when the browser looked for it.
  useEffect(() => {
    if (initialId && initialId === hashId()) {
      requestAnimationFrame(() => document.getElementById(initialId)?.scrollIntoView?.())
    }
  }, [initialId])

  const matched = searchable ? filterFaq(entries, query) : entries
  const useGroups = grouped ?? entries.some((entry) => Boolean(entry.topic))
  const groups: FaqGroup[] = useGroups
    ? groupFaq(matched)
    : [{ topic: ungroupedFaqTopic, entries: matched }]
  const showTabs = useGroups && groups.length > 1
  // The chosen topic, or the first one that still has matches.
  const active = groups.some((group) => group.topic === tab) ? tab! : groups[0]?.topic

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
          value: (openId ?? openSingle) || '',
          onValueChange: (value: string) => {
            setOpenSingle(value || undefined)
            onOpenChange?.(value || undefined)
          },
        } as const)
      : ({ type: 'multiple', value: openMany, onValueChange: setOpenMany } as const)

  const questions = (group: FaqGroup) => (
    <Accordion {...accordionProps}>
      {group.entries.map((entry: FaqEntry) => (
        <AccordionItem key={entry.id} id={entry.id} value={entry.id} className="scroll-mt-20">
          <AccordionTrigger className={cn(isDense ? 'py-1.5 text-sm' : 'py-3 text-base')}>
            {entry.question}
          </AccordionTrigger>
          <AccordionContent className={cn('text-muted-foreground', isDense && 'text-sm')}>
            {entry.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )

  const vertical = orientation === 'vertical'

  return (
    <section
      data-slot="faq-list-tabs"
      data-variant={look}
      data-dense={isDense || undefined}
      data-orientation={orientation}
      aria-labelledby={`${id}-title`}
      className={cn(faqListTabsVariants({ variant: look, dense: isDense }), className)}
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

      {matched.length === 0 ? null : showTabs ? (
        <Tabs
          value={active}
          onValueChange={setTab}
          orientation={orientation}
          className={cn(
            vertical && 'flex-col @2xl/faq:flex-row @2xl/faq:items-start',
            vertical
              ? isDense
                ? '@2xl/faq:gap-4'
                : '@2xl/faq:gap-8'
              : isDense
                ? 'gap-2'
                : 'gap-3',
          )}
        >
          <TabsList
            aria-label={faqListTabsCopy.topics}
            aria-orientation={orientation}
            onKeyDown={vertical ? moveWithUpDown : undefined}
            variant={look === 'plain' ? 'line' : 'default'}
            className={cn(
              'h-auto max-w-full',
              vertical ? 'w-full shrink-0 items-stretch @2xl/faq:w-56' : 'flex-wrap justify-start',
            )}
          >
            {groups.map((group) => (
              <TabsTrigger
                key={group.topic}
                value={group.topic}
                className={cn(
                  'h-auto min-h-7 flex-none',
                  vertical && 'justify-between whitespace-normal text-left',
                )}
              >
                <span>{group.topic}</span>
                <span className="text-muted-foreground text-xs tabular-nums">
                  <span aria-hidden="true">{group.entries.length}</span>
                  <span className="sr-only">{`, ${faqListCopy.count(group.entries.length)}`}</span>
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
          {groups.map((group) => (
            <TabsContent key={group.topic} value={group.topic} className="min-w-0">
              {questions(group)}
            </TabsContent>
          ))}
        </Tabs>
      ) : (
        questions(groups[0]!)
      )}
    </section>
  )
}
