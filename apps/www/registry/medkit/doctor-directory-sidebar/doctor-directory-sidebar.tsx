import { useId } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Search } from 'lucide-react'
import {
  doctorDirectoryAny,
  doctorDirectoryFilters,
  doctorDirectoryText,
  useDoctorDirectory,
  type DoctorDirectoryProps,
  type DoctorDirectorySelectFilter,
} from '@/components/doctor-directory'
import { DoctorCardRow, type DoctorCardRowVariant } from '@/components/doctor-card-row'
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
import { cn } from '@/lib/utils'

/**
 * Doctor Directory, sidebar design: the same `Practitioner` records, props and filtering as
 * `doctor-directory` (its `useDoctorDirectory` hook), laid out like a search results page. The
 * search box and the filters stack in a left column; the count and the results run down the
 * right as `DoctorCardRow` rows. On a narrow container the filters sit above the results.
 */

/**
 * Looks of the block. A variant changes surfaces, rules and spacing only; the controls, the
 * results and the behaviour are the same in every one. To add a look, add a key here and in
 * `sidebarLook` and `rowVariant`.
 */
export const doctorDirectorySidebarVariants = cva(
  '@container/directory flex w-full min-w-0 flex-col',
  {
    variants: {
      variant: {
        /** Filters in a framed panel, framed rows, the house default. */
        default: '',
        /** A muted band: for alternating sections of a landing page. */
        muted: 'bg-muted/40 rounded-2xl',
        /** No surfaces: a rule beside the filters and outlined rows. */
        plain: '',
      },
      /** Tighter spacing; rows go dense too. */
      dense: {
        true: 'gap-3',
        false: 'gap-5',
      },
    },
    compoundVariants: [
      { variant: 'muted', dense: true, className: 'p-4' },
      { variant: 'muted', dense: false, className: 'p-6 @3xl/directory:p-8' },
    ],
    defaultVariants: { variant: 'default', dense: false },
  },
)

export type DoctorDirectorySidebarVariant = NonNullable<
  VariantProps<typeof doctorDirectorySidebarVariants>['variant']
>

/** Surface of the filter column per look. */
const sidebarLook: Record<DoctorDirectorySidebarVariant, string> = {
  default: 'bg-card text-card-foreground rounded-xl border shadow-xs',
  muted: 'bg-background rounded-xl',
  plain: '@3xl/directory:border-r @3xl/directory:pr-5',
}

/** Row look per block look. */
const rowVariant: Record<DoctorDirectorySidebarVariant, DoctorCardRowVariant> = {
  default: 'default',
  muted: 'default',
  plain: 'outline',
}

/**
 * The same props as `DoctorDirectory`, so a page swaps designs without reshaping data.
 * `columns` and `layout` are accepted for that reason and ignored: results are one row each.
 */
export interface DoctorDirectorySidebarProps
  extends
    Omit<DoctorDirectoryProps, 'variant' | 'dense'>,
    VariantProps<typeof doctorDirectorySidebarVariants> {}

export function DoctorDirectorySidebar({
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
  columns: _columns,
  layout: _layout,
  pageSize,
  variant,
  dense,
  className,
  ...props
}: DoctorDirectorySidebarProps) {
  const look: DoctorDirectorySidebarVariant = variant ?? 'default'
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
            <SelectItem value={doctorDirectoryAny}>{doctorDirectoryText.any}</SelectItem>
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
      data-slot="doctor-directory-sidebar"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-labelledby={`${id}-title`}
      className={cn(doctorDirectorySidebarVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <div className="flex flex-col gap-2">
        <Heading
          id={`${id}-title`}
          className={cn(
            'font-semibold tracking-tight',
            isDense ? 'text-xl' : 'text-2xl @3xl/directory:text-3xl',
          )}
        >
          {title}
        </Heading>
        {intro ? (
          <p className="text-muted-foreground max-w-prose text-sm @xl/directory:text-base">
            {intro}
          </p>
        ) : null}
      </div>

      <div
        className={cn(
          'flex flex-col @3xl/directory:grid @3xl/directory:grid-cols-[15rem_minmax(0,1fr)] @3xl/directory:items-start',
          isDense ? 'gap-3' : 'gap-5',
        )}
      >
        <form
          role="search"
          aria-label={doctorDirectoryText.search}
          onSubmit={(event) => event.preventDefault()}
          className={cn(
            'flex min-w-0 flex-col @3xl/directory:sticky @3xl/directory:top-4',
            isDense ? 'gap-3' : 'gap-4',
            look !== 'plain' && (isDense ? 'p-3' : 'p-4'),
            sidebarLook[look],
          )}
        >
          <div className="flex flex-col gap-1.5">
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
              <div key="accepting" className="flex items-center gap-2">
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
          {filtering ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="self-start"
              onClick={directory.clear}
            >
              {doctorDirectoryText.clear}
            </Button>
          ) : null}
        </form>

        <div className={cn('flex min-w-0 flex-col', isDense ? 'gap-2' : 'gap-3')}>
          <p role="status" className="text-muted-foreground text-sm">
            {practitioners.length === 0
              ? doctorDirectoryText.none
              : matched.length === 0
                ? doctorDirectoryText.empty
                : doctorDirectoryText.count(matched.length)}
          </p>

          {shown.length > 0 ? (
            <ul className={cn('flex flex-col', isDense ? 'gap-2' : 'gap-3')}>
              {shown.map((practitioner) => (
                <li key={practitioner.id} className="min-w-0">
                  <DoctorCardRow
                    practitioner={practitioner}
                    locations={locations}
                    headingLevel={headingLevel === 2 ? 3 : 4}
                    variant={rowVariant[look]}
                    dense={isDense}
                    onSelect={onSelect}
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
        </div>
      </div>
    </section>
  )
}
