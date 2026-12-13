import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Search } from 'lucide-react'
import { DoctorCard, type DoctorCardLayout } from '@/components/doctor-card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  matchPractitioners,
  practitionerFacets,
  practitionerGenderLabel,
  type Location,
  type MatchPractitionersOptions,
  type Practitioner,
  type PractitionerGender,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Words. Edit here to change them everywhere in the block.
 */
export const doctorDirectoryText = {
  title: 'Find a doctor',
  search: 'Search doctors',
  placeholder: 'Name, specialty or language',
  specialty: 'Specialty',
  location: 'Location',
  language: 'Language',
  gender: 'Gender',
  accepting: 'Accepting new patients',
  any: 'Any',
  clear: 'Clear filters',
  showMore: (n: number) => `Show ${n} more`,
  count: (n: number) => (n === 1 ? '1 doctor' : `${n} doctors`),
  empty: 'No doctors match',
  none: 'No doctors listed',
}

/**
 * Looks of the block. A variant changes surfaces, rules and spacing only; the controls, the
 * results and the behaviour are the same in every one. To add a look, add a key here.
 */
export const doctorDirectoryVariants = cva('flex w-full flex-col', {
  variants: {
    variant: {
      /** Cards on the card surface over the page background, the house default. */
      default: '',
      /** A muted band with plain cards: for alternating sections of a landing page. */
      muted: 'bg-muted/40 rounded-2xl',
      /** No surfaces: outline cards only. */
      plain: '',
    },
    /** Tighter spacing; cards go dense too. */
    dense: {
      true: 'gap-3',
      false: 'gap-5',
    },
  },
  compoundVariants: [
    { variant: 'muted', dense: true, className: 'p-4' },
    { variant: 'muted', dense: false, className: 'p-6 sm:p-8' },
  ],
  defaultVariants: { variant: 'default', dense: false },
})

export type DoctorDirectoryVariant = NonNullable<
  VariantProps<typeof doctorDirectoryVariants>['variant']
>

/** Card look per block look. */
const cardVariant: Record<DoctorDirectoryVariant, 'default' | 'plain' | 'outline'> = {
  default: 'default',
  muted: 'plain',
  plain: 'outline',
}

export type DoctorDirectoryFilter = 'specialty' | 'location' | 'language' | 'gender' | 'accepting'

export const doctorDirectoryFilters: readonly DoctorDirectoryFilter[] = [
  'specialty',
  'location',
  'language',
  'gender',
  'accepting',
]

export type DoctorDirectoryColumns = 1 | 2 | 3

const columnClass: Record<DoctorDirectoryColumns, string> = {
  1: '',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
}

/** The value a Select carries for "Any"; Radix selects cannot carry an empty string. */
export const doctorDirectoryAny = '__any__'
const ANY = doctorDirectoryAny

export interface DoctorDirectoryProps
  extends
    Omit<ComponentProps<'section'>, 'onSelect' | 'title'>,
    VariantProps<typeof doctorDirectoryVariants> {
  practitioners: Practitioner[]
  /** Sites to filter by and to name on the cards. */
  locations?: Location[]
  title?: ReactNode
  headingLevel?: 2 | 3
  intro?: ReactNode
  /** Which filters to offer, in this order. All by default. */
  filters?: DoctorDirectoryFilter[]
  /** Controlled search text; omit for an internal one. */
  query?: string
  onQueryChange?: (query: string) => void
  /** Filters in force at first render. */
  initialFilters?: Omit<MatchPractitionersOptions, 'query'>
  /** Makes each card a button. */
  onSelect?: (practitioner: Practitioner) => void
  columns?: DoctorDirectoryColumns
  layout?: DoctorCardLayout
  /** Cards shown before "Show more"; omit to show all. */
  pageSize?: number
}

/** Filters other than the search text. */
export type DoctorDirectoryFilterValues = Omit<MatchPractitionersOptions, 'query'>

type Filters = DoctorDirectoryFilterValues

/** The filters offered as a Select. */
export type DoctorDirectorySelectFilter = Exclude<DoctorDirectoryFilter, 'accepting'>

export interface UseDoctorDirectoryOptions {
  practitioners: Practitioner[]
  locations?: Location[]
  query?: string
  onQueryChange?: (query: string) => void
  initialFilters?: DoctorDirectoryFilterValues
  pageSize?: number
}

/**
 * Search, filter and paging state of a doctor directory, shared by its designs
 * (`doctor-directory-sidebar`) so they filter exactly alike.
 */
export function useDoctorDirectory({
  practitioners,
  locations = [],
  query,
  onQueryChange,
  initialFilters,
  pageSize,
}: UseDoctorDirectoryOptions) {
  const [ownQuery, setOwnQuery] = useState('')
  const [active, setActive] = useState<Filters>(initialFilters ?? {})
  const [shownCount, setShownCount] = useState(pageSize)

  const text = query ?? ownQuery
  const setQuery = (value: string) => {
    if (onQueryChange) onQueryChange(value)
    if (query === undefined) setOwnQuery(value)
    setShownCount(pageSize)
  }
  const patch = (change: Filters) => {
    setActive((current) => ({ ...current, ...change }))
    setShownCount(pageSize)
  }

  const specialties = practitionerFacets(practitioners, 'specialties')
  const languages = practitionerFacets(practitioners, 'languages')
  const matched = matchPractitioners(practitioners, { ...active, query: text })
  const shown = shownCount !== undefined ? matched.slice(0, shownCount) : matched
  const hidden = matched.length - shown.length
  const filtering = text.trim() !== '' || Object.values(active).some((value) => value !== undefined)

  /** Label and options of a Select filter, or null when there is nothing to choose from. */
  const selectOptions = (
    key: DoctorDirectorySelectFilter,
  ): { label: string; options: { value: string; label: string }[] } | null => {
    switch (key) {
      case 'specialty':
        return {
          label: doctorDirectoryText.specialty,
          options: specialties.map((value) => ({ value, label: value })),
        }
      case 'location':
        return locations.length > 0
          ? {
              label: doctorDirectoryText.location,
              options: locations.map((location) => ({ value: location.id, label: location.name })),
            }
          : null
      case 'language':
        return languages.length > 0
          ? {
              label: doctorDirectoryText.language,
              options: languages.map((value) => ({ value, label: value })),
            }
          : null
      case 'gender':
        return {
          label: doctorDirectoryText.gender,
          options: (Object.keys(practitionerGenderLabel) as PractitionerGender[]).map((value) => ({
            value,
            label: practitionerGenderLabel[value],
          })),
        }
    }
  }
  /** Current value of a Select filter; `doctorDirectoryAny` when none is chosen. */
  const selectValue = (key: DoctorDirectorySelectFilter) =>
    (key === 'location' ? active.locationId : key === 'gender' ? active.gender : active[key]) ?? ANY
  const setSelect = (key: DoctorDirectorySelectFilter, value: string) => {
    const next = value === ANY ? undefined : value
    if (key === 'location') patch({ locationId: next })
    else if (key === 'gender') patch({ gender: next as PractitionerGender | undefined })
    else patch({ [key]: next })
  }
  const setAccepting = (checked: boolean) =>
    patch({ acceptingNewPatients: checked ? true : undefined })
  const clear = () => {
    setActive({})
    setQuery('')
  }
  const showMore = () => setShownCount((count) => (count ?? 0) + (pageSize ?? hidden))

  return {
    query: text,
    setQuery,
    active,
    matched,
    shown,
    hidden,
    filtering,
    selectOptions,
    selectValue,
    setSelect,
    setAccepting,
    clear,
    showMore,
  }
}

export function DoctorDirectory({
  practitioners,
  locations = [],
  title = doctorDirectoryText.title,
  headingLevel = 2,
  intro,
  filters = [...doctorDirectoryFilters],
  query,
  onQueryChange,
  initialFilters,
  onSelect,
  columns = 2,
  layout = 'vertical',
  pageSize,
  variant,
  dense,
  className,
  ...props
}: DoctorDirectoryProps) {
  const look: DoctorDirectoryVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const Heading = `h${headingLevel}` as const
  const directory = useDoctorDirectory({
    practitioners,
    locations,
    query,
    onQueryChange,
    initialFilters,
    pageSize,
  })
  const { matched, shown, hidden, filtering } = directory

  const selectFilter = (key: DoctorDirectorySelectFilter) => {
    const filter = directory.selectOptions(key)
    if (!filter) return null
    return (
      <div key={key} className="flex min-w-0 flex-col gap-1.5">
        <Label htmlFor={`${id}-${key}`}>{filter.label}</Label>
        <Select
          value={directory.selectValue(key)}
          onValueChange={(value) => directory.setSelect(key, value)}
        >
          <SelectTrigger id={`${id}-${key}`} className="w-full" size={isDense ? 'sm' : 'default'}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ANY}>{doctorDirectoryText.any}</SelectItem>
            {filter.options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    )
  }

  return (
    <section
      data-slot="doctor-directory"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-labelledby={`${id}-title`}
      className={cn(doctorDirectoryVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <div className="flex flex-col gap-2">
        <Heading
          id={`${id}-title`}
          className={cn(
            'font-semibold tracking-tight',
            isDense ? 'text-xl' : 'text-2xl sm:text-3xl',
          )}
        >
          {title}
        </Heading>
        {intro ? (
          <p className="text-muted-foreground max-w-prose text-sm sm:text-base">{intro}</p>
        ) : null}
      </div>

      <form
        role="search"
        aria-label={doctorDirectoryText.search}
        onSubmit={(event) => event.preventDefault()}
        className={cn('grid gap-3', 'sm:grid-cols-2 lg:grid-cols-4')}
      >
        <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-4">
          <Label htmlFor={`${id}-query`}>{doctorDirectoryText.search}</Label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2"
            />
            <Input
              id={`${id}-query`}
              type="search"
              value={directory.query}
              placeholder={doctorDirectoryText.placeholder}
              onChange={(event) => directory.setQuery(event.target.value)}
              className="pl-8"
            />
          </div>
        </div>
        {filters.map((filter) =>
          filter === 'accepting' ? (
            <div key="accepting" className="flex items-center gap-2 self-end pb-2">
              <Checkbox
                id={`${id}-accepting`}
                checked={directory.active.acceptingNewPatients === true}
                onCheckedChange={(checked) => directory.setAccepting(checked === true)}
              />
              <Label htmlFor={`${id}-accepting`}>{doctorDirectoryText.accepting}</Label>
            </div>
          ) : (
            selectFilter(filter)
          ),
        )}
      </form>

      <div className="flex flex-wrap items-center gap-3">
        <p role="status" className="text-muted-foreground text-sm">
          {practitioners.length === 0
            ? doctorDirectoryText.none
            : matched.length === 0
              ? doctorDirectoryText.empty
              : doctorDirectoryText.count(matched.length)}
        </p>
        {filtering ? (
          <Button type="button" variant="ghost" size="sm" onClick={directory.clear}>
            {doctorDirectoryText.clear}
          </Button>
        ) : null}
      </div>

      {shown.length > 0 ? (
        <ul className={cn('grid', isDense ? 'gap-2' : 'gap-3 sm:gap-4', columnClass[columns])}>
          {shown.map((practitioner) => (
            <li key={practitioner.id} className="min-w-0">
              <DoctorCard
                practitioner={practitioner}
                locations={locations}
                headingLevel={headingLevel === 2 ? 3 : 4}
                variant={cardVariant[look]}
                dense={isDense}
                layout={layout}
                onSelect={onSelect}
                className="h-full"
              />
            </li>
          ))}
        </ul>
      ) : null}

      {hidden > 0 ? (
        <div>
          <Button type="button" variant="outline" size="sm" onClick={directory.showMore}>
            {doctorDirectoryText.showMore(hidden)}
          </Button>
        </div>
      ) : null}
    </section>
  )
}
