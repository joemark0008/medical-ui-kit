import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { BellRing, ChevronDown, ChevronUp, Phone, Radio } from 'lucide-react'
import { summarizeCareTeamLine } from '@/components/care-team-card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { initials, sortCareTeam, type CareTeamMember } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Care Team Card, list design: the same `CareTeamMember` records as `care-team-card`, as a
 * compact avatar list for side panels. Each row has the name, the role and service, "Primary"
 * and "On call" in words, and an inline call link (or a page action) at the end.
 */

/** Words of the list. Edit here to change them everywhere. */
export const careTeamCardListLabel = {
  title: 'Care team',
  empty: 'No care team recorded',
  primary: 'Primary',
  onCall: 'On call',
  call: 'Call',
  page: 'Page',
  pager: 'Pager',
} as const

/**
 * Looks of the list. A variant changes the surface only; rows, words and behaviour are the same
 * in every one. The root carries `data-variant` and `data-dense`. To add a look, add a key here.
 */
export const careTeamCardListVariants = cva('flex min-w-0 flex-col text-sm', {
  variants: {
    variant: {
      /** Framed panel on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-lg border shadow-xs',
      /** No frame, no surface: straight into a sidebar or a sheet. */
      plain: '',
      /** A quiet muted band, for nesting inside a card. */
      muted: 'bg-muted/50 rounded-lg',
    },
    /** Smaller avatars and tighter rows. Same rows and words. */
    dense: { true: '', false: '' },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type CareTeamCardListVariant = NonNullable<
  VariantProps<typeof careTeamCardListVariants>['variant']
>

export interface CareTeamCardListProps
  extends
    Omit<ComponentProps<'section'>, 'title' | 'onSelect'>,
    VariantProps<typeof careTeamCardListVariants> {
  members: CareTeamMember[]
  /** `primary` (default): primary members first. `none`: the input order. */
  sort?: 'primary' | 'none'
  /** Show at most this many members behind a "Show N more" control. */
  max?: number
  /** When given, each name is a button that reports the member. */
  onSelect?: (member: CareTeamMember) => void
  /**
   * When given, members with a pager get a "Page" button that reports them. Without it the
   * pager number is shown as text.
   */
  onPage?: (member: CareTeamMember) => void
  /** Heading. Defaults to "Care team". */
  title?: ReactNode
  /** Rendered at the end of the heading row. */
  actions?: ReactNode
  loading?: boolean
  loadingRows?: number
}

const telHref = (phone: string) => `tel:${phone.replace(/\s+/g, '')}`

export function CareTeamCardList({
  members,
  sort = 'primary',
  max,
  onSelect,
  onPage,
  title,
  actions,
  loading = false,
  loadingRows = 3,
  variant,
  dense,
  className,
  ...props
}: CareTeamCardListProps) {
  const [expanded, setExpanded] = useState(false)
  const titleId = useId()
  const look: CareTeamCardListVariant = variant ?? 'default'
  const isDense = dense ?? false
  const sorted = sort === 'primary' ? sortCareTeam(members) : members
  const visible = max !== undefined && !expanded ? sorted.slice(0, max) : sorted
  const hidden = sorted.length - visible.length
  const summary = loading ? '' : summarizeCareTeamLine(members)
  const pad = isDense ? 'px-3' : 'px-4'
  const avatar = isDense ? 'size-7' : 'size-9'

  return (
    <section
      aria-labelledby={titleId}
      aria-busy={loading || undefined}
      data-slot="care-team-card-list"
      data-variant={look}
      data-dense={isDense || undefined}
      className={cn(careTeamCardListVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <div className={cn('flex items-center gap-2', pad, isDense ? 'py-2' : 'py-3')}>
        <h3 id={titleId} className="font-semibold">
          {title ?? careTeamCardListLabel.title}
        </h3>
        {summary ? <span className="text-muted-foreground text-xs">{summary}</span> : null}
        {actions ? <div className="ml-auto flex items-center gap-1">{actions}</div> : null}
      </div>

      {loading ? (
        <div className={cn('flex flex-col gap-3 border-t', pad, isDense ? 'py-2' : 'py-3')}>
          {Array.from({ length: loadingRows }, (_, i) => (
            <div
              key={i}
              data-slot="care-team-card-list-skeleton"
              className="flex items-center gap-3"
            >
              <Skeleton className={cn('shrink-0 rounded-full', avatar)} />
              <div className="flex flex-1 flex-col gap-1.5">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
          ))}
        </div>
      ) : members.length === 0 ? (
        <p
          data-slot="care-team-card-list-empty"
          className={cn('text-muted-foreground border-t', pad, isDense ? 'py-2' : 'py-3')}
        >
          {careTeamCardListLabel.empty}
        </p>
      ) : (
        <ul aria-labelledby={titleId} className="divide-y border-t">
          {visible.map((member, index) => {
            const roleLine = [member.role, member.specialty, member.service]
              .filter(Boolean)
              .join(' · ')
            const phone = member.contact?.phone
            const pager = member.contact?.pager
            return (
              <li
                key={member.id ?? `${member.name}-${index}`}
                data-slot="care-team-card-list-member"
                data-primary={member.primary || undefined}
                data-on-call={member.onCall || undefined}
                className={cn('flex items-center gap-3', pad, isDense ? 'py-1.5' : 'py-2.5')}
              >
                <Avatar className={cn('shrink-0', avatar)}>
                  <AvatarImage src={member.photoUrl} alt="" />
                  <AvatarFallback className={isDense ? 'text-[0.625rem]' : 'text-xs'}>
                    {initials(member.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex min-w-0 flex-1 flex-col">
                  {onSelect ? (
                    <Button
                      type="button"
                      variant="link"
                      onClick={() => onSelect(member)}
                      className="text-foreground h-auto justify-start p-0 text-left font-semibold whitespace-normal"
                    >
                      {member.name}
                    </Button>
                  ) : (
                    <span className="font-semibold">{member.name}</span>
                  )}
                  <span className="text-muted-foreground text-xs">
                    <span>{roleLine}</span>
                  </span>
                  {member.primary || member.onCall ? (
                    <span className="flex flex-wrap items-center gap-x-2 text-xs font-medium">
                      {member.primary ? (
                        <span data-slot="care-team-card-list-primary">
                          {careTeamCardListLabel.primary}
                        </span>
                      ) : null}
                      {member.onCall ? (
                        <span
                          data-slot="care-team-card-list-on-call"
                          className="text-medkit-normal flex items-center gap-1"
                        >
                          <BellRing aria-hidden="true" className="size-3" />
                          {careTeamCardListLabel.onCall}
                        </span>
                      ) : null}
                    </span>
                  ) : null}
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {pager && onPage ? (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`${careTeamCardListLabel.page} ${member.name}, ${pager}`}
                      title={`${careTeamCardListLabel.page} ${pager}`}
                      onClick={() => onPage(member)}
                    >
                      <Radio data-icon="inline-start" aria-hidden="true" />
                    </Button>
                  ) : pager ? (
                    <span
                      className="text-muted-foreground flex items-center gap-1 text-xs tabular-nums"
                      title={`${careTeamCardListLabel.pager} ${pager}`}
                    >
                      <Radio aria-hidden="true" className="size-3" />
                      <span className="sr-only">{careTeamCardListLabel.pager} </span>
                      {pager}
                    </span>
                  ) : null}
                  {phone ? (
                    <Button
                      asChild
                      variant="outline"
                      size="icon-sm"
                      title={`${careTeamCardListLabel.call} ${phone}`}
                    >
                      <a
                        href={telHref(phone)}
                        aria-label={`${careTeamCardListLabel.call} ${member.name}, ${phone}`}
                      >
                        <Phone data-icon="inline-start" aria-hidden="true" />
                      </a>
                    </Button>
                  ) : null}
                </div>
              </li>
            )
          })}
        </ul>
      )}

      {!loading && max !== undefined && sorted.length > max ? (
        <div className={cn('border-t py-1.5', isDense ? 'px-1.5' : 'px-2.5')}>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? 'Show less' : `Show ${hidden} more`}
            {expanded ? (
              <ChevronUp aria-hidden="true" data-icon="inline-end" />
            ) : (
              <ChevronDown aria-hidden="true" data-icon="inline-end" />
            )}
          </Button>
        </div>
      ) : null}
    </section>
  )
}
