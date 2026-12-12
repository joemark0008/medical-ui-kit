import { useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { Skeleton } from '@/components/ui/skeleton'
import {
  formatAge,
  formatDate,
  initials,
  patientStatusLabel,
  type DateInput,
  type Patient,
  type PatientSex,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Words. Edit here to change them everywhere in the box.
 */
export const patientSearchText = {
  tooShort: (n: number) => `Type at least ${n} ${n === 1 ? 'character' : 'characters'}`,
  empty: 'No patients match',
  recent: 'Recent',
  more: (n: number) => `${n} more, refine your search`,
  loading: 'Searching',
  placeholder: 'Search by name or MRN',
  label: 'Search patients',
}

export const patientSearchSexLabel: Record<PatientSex, string> = {
  female: 'Female',
  male: 'Male',
  other: 'Other',
  unknown: 'Sex unknown',
}

/**
 * Looks of the box. A variant changes surfaces, rules and spacing only; the rows, the states
 * and the keyboard behaviour are the same in every one. The one exception is `inline`, which
 * keeps the list hidden until there is a query (or a search is running), for page headers.
 * To add a look, add a key here and in `listLook`.
 */
export const patientSearchVariants = cva('relative flex w-full flex-col', {
  variants: {
    variant: {
      /** Framed box on the card surface with the list inside, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border shadow-sm',
      /** No frame or surface: for your own popover, dialog or sheet. */
      plain: 'bg-transparent p-0',
      /** Input only; the list drops below it once there is a query. */
      inline: 'overflow-visible bg-transparent p-0',
    },
    /** One line per row, no avatar, no date of birth. */
    dense: {
      true: '',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type PatientSearchVariant = NonNullable<
  VariantProps<typeof patientSearchVariants>['variant']
>

/** List container classes per look; `inline` floats the list under the input. */
const listLook: Record<PatientSearchVariant, string> = {
  default: '',
  plain: '',
  inline:
    'bg-popover text-popover-foreground absolute inset-x-0 top-full z-50 mt-1 rounded-xl border p-1 shadow-md',
}

export interface PatientSearchProps
  extends
    Omit<
      ComponentProps<typeof Command>,
      | 'onSelect'
      | 'value'
      | 'defaultValue'
      | 'onValueChange'
      | 'shouldFilter'
      | 'label'
      | 'results'
      | 'placeholder'
    >,
    VariantProps<typeof patientSearchVariants> {
  /** The matches the consumer computed for the query; rendered as given, never filtered. */
  results: Patient[]
  /** Controlled query. Omit to let the box keep its own, starting from `defaultQuery`. */
  query?: string
  defaultQuery?: string
  onQueryChange?: (query: string) => void
  /** Called with the picked patient on click or Enter. */
  onSelect?: (patient: Patient) => void
  /** Shown under a "Recent" heading while the query is empty (not in the inline look). */
  recent?: Patient[]
  /** Placeholder rows and a busy marker while the consumer fetches. */
  loading?: boolean
  loadingRows?: number
  /** Shown when a long-enough query has no results. */
  emptyMessage?: ReactNode
  /** Shortest trimmed query that shows results; below it a hint asks for more. 0 disables. */
  minLength?: number
  /** Rows shown before the "N more" line. */
  maxResults?: number
  placeholder?: string
  /** Accessible name of the search input and its list. */
  label?: string
  /** Wrap the matched stretch of the name and MRN in a mark. */
  highlight?: boolean
  /** Reference date for the ages; defaults to today. Pass a fixed date in tests. */
  now?: DateInput
  /** Replaces the default row body; the row stays a selectable option. */
  renderResult?: (patient: Patient) => ReactNode
}

export function PatientSearch({
  results,
  query,
  defaultQuery = '',
  onQueryChange,
  onSelect,
  recent = [],
  loading = false,
  loadingRows = 3,
  emptyMessage = patientSearchText.empty,
  minLength = 2,
  maxResults = 8,
  placeholder = patientSearchText.placeholder,
  label = patientSearchText.label,
  highlight = true,
  now,
  renderResult,
  variant,
  dense,
  className,
  ...props
}: PatientSearchProps) {
  const look: PatientSearchVariant = variant ?? 'default'
  const isDense = dense ?? false
  const [internal, setInternal] = useState(defaultQuery)
  const value = query ?? internal

  function change(next: string) {
    if (query === undefined) setInternal(next)
    onQueryChange?.(next)
  }

  const q = value.trim()
  const tooShort = q.length < Math.max(0, minLength)
  const showRecent = q === '' && recent.length > 0 && look !== 'inline'
  const shown = results.slice(0, Math.max(0, maxResults))
  const more = results.length - shown.length
  const showList = look !== 'inline' || q !== '' || loading
  const matchQuery = highlight ? q : ''

  function row(patient: Patient) {
    const key = patient.id ?? patient.mrn
    return (
      <CommandItem
        key={key}
        value={key}
        data-slot="patient-search-result"
        className={cn('items-center gap-3', isDense ? 'py-1' : 'py-1.5')}
        onSelect={() => onSelect?.(patient)}
      >
        {renderResult ? (
          renderResult(patient)
        ) : (
          <PatientSearchResult patient={patient} query={matchQuery} dense={isDense} now={now} />
        )}
      </CommandItem>
    )
  }

  let content: ReactNode
  if (loading) {
    content = (
      <div className="flex flex-col gap-1 p-1" data-slot="patient-search-loading">
        <span role="status" className="sr-only">
          {patientSearchText.loading}
        </span>
        {Array.from({ length: Math.max(1, loadingRows) }, (_, i) => (
          <div key={i} className="flex items-center gap-3 px-2 py-1.5">
            {isDense ? null : <Skeleton className="size-8 shrink-0 rounded-full" />}
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <Skeleton className="h-3.5 w-1/2" />
              {isDense ? null : <Skeleton className="h-3 w-1/3" />}
            </div>
          </div>
        ))}
      </div>
    )
  } else if (showRecent) {
    content = <CommandGroup heading={patientSearchText.recent}>{recent.map(row)}</CommandGroup>
  } else if (tooShort) {
    content = (
      <p
        data-slot="patient-search-hint"
        className="text-muted-foreground px-2 py-6 text-center text-sm"
      >
        {patientSearchText.tooShort(Math.max(0, minLength))}
      </p>
    )
  } else if (results.length === 0) {
    content = <CommandEmpty data-slot="patient-search-empty">{emptyMessage}</CommandEmpty>
  } else {
    content = (
      <>
        <CommandGroup value="results">{shown.map(row)}</CommandGroup>
        {more > 0 ? (
          <p
            data-slot="patient-search-more"
            className="text-muted-foreground border-t px-2 py-1.5 text-xs"
          >
            {patientSearchText.more(more)}
          </p>
        ) : null}
      </>
    )
  }

  return (
    <Command
      data-slot="patient-search"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      shouldFilter={false}
      label={label}
      className={cn(patientSearchVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <CommandInput value={value} onValueChange={change} placeholder={placeholder} />
      {showList ? (
        <CommandList data-slot="patient-search-list" label={label} className={listLook[look]}>
          {content}
        </CommandList>
      ) : null}
    </Command>
  )
}

export interface PatientSearchResultProps {
  patient: Patient
  /** The trimmed query to mark inside the name and MRN; empty marks nothing. */
  query?: string
  dense?: boolean
  now?: DateInput
}

/** The default row body: avatar, name, sex and age, MRN, date of birth and status word. */
export function PatientSearchResult({
  patient,
  query = '',
  dense = false,
  now,
}: PatientSearchResultProps) {
  // Dates come from records and may be malformed: show the raw value rather than "NaN".
  let dob = String(patient.dateOfBirth)
  let age: string | undefined
  try {
    dob = formatDate(patient.dateOfBirth)
    age = formatAge(patient.dateOfBirth, now)
  } catch {
    age = undefined
  }
  const sexAge = [patient.sex ? patientSearchSexLabel[patient.sex] : undefined, age]
    .filter(Boolean)
    .join(' · ')

  return (
    <>
      {dense ? null : (
        <Avatar className="size-8 shrink-0">
          <AvatarImage src={patient.photoUrl} alt="" />
          <AvatarFallback className="text-xs">{initials(patient.name)}</AvatarFallback>
        </Avatar>
      )}
      <span
        className={cn(
          'flex min-w-0 flex-1',
          dense ? 'flex-row items-baseline gap-x-2' : 'flex-col gap-y-0.5',
        )}
      >
        <span className="flex min-w-0 flex-wrap items-baseline gap-x-2">
          <span className="truncate font-medium" title={patient.name}>
            <Highlight text={patient.name} query={query} />
          </span>
          {sexAge ? <span className="text-muted-foreground text-xs">{sexAge}</span> : null}
        </span>
        <span className="text-muted-foreground flex min-w-0 flex-wrap gap-x-3 text-xs">
          <span>
            <span className="sr-only">MRN </span>
            <span className="text-foreground font-mono">
              <Highlight text={patient.mrn} query={query} />
            </span>
          </span>
          {dense ? null : (
            <span>
              DOB <span className="text-foreground">{dob}</span>
            </span>
          )}
        </span>
      </span>
      {patient.status ? (
        <Badge variant="outline" className="shrink-0">
          {patientStatusLabel[patient.status]}
        </Badge>
      ) : null}
    </>
  )
}

/** Marks the first case-insensitive, literal occurrence of `query` inside `text`. */
function Highlight({ text, query }: { text: string; query: string }) {
  if (!query) return <>{text}</>
  const index = text.toLowerCase().indexOf(query.toLowerCase())
  if (index === -1) return <>{text}</>
  const end = index + query.length
  return (
    <>
      {text.slice(0, index)}
      <mark data-slot="patient-search-match" className="bg-primary/15 rounded-xs text-inherit">
        {text.slice(index, end)}
      </mark>
      {text.slice(end)}
    </>
  )
}
