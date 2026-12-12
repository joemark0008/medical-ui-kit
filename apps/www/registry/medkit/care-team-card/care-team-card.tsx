import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ChevronDown, ChevronUp, Mail, Phone, Radio } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { formatDate, initials, sortCareTeam, type CareTeamMember } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Looks of the card. A variant changes the frame only: rows, words and behaviour are the same
 * in every one. Applied on the shadcn `Card`. To add a look, add a key here.
 */
export const careTeamCardVariants = cva('gap-3', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: '',
      /** No frame, no surface: for a sheet or a page section. */
      plain: 'bg-transparent shadow-none ring-0',
      /** Ring only, no surface fill. */
      outline: 'bg-transparent shadow-none',
    },
    /** One line per member, smaller avatar, no contact lines: for side panels. */
    dense: {
      true: '[--card-spacing:--spacing(3)]',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type CareTeamCardVariant = NonNullable<VariantProps<typeof careTeamCardVariants>['variant']>

const rowPad = (dense: boolean) =>
  dense ? 'px-(--card-spacing) py-1.5' : 'px-(--card-spacing) py-2.5'

export interface CareTeamMemberItemProps extends Omit<ComponentProps<'li'>, 'onSelect'> {
  member: CareTeamMember
  dense?: boolean
  /** When given, the name is a button that reports the member. */
  onSelect?: (member: CareTeamMember) => void
}

/** One member row. Renders an `li`, so place it in a `ul`. */
export function CareTeamMemberItem({
  member,
  dense = false,
  onSelect,
  className,
  ...props
}: CareTeamMemberItemProps) {
  const roleLine = [member.role, member.specialty].filter(Boolean).join(' · ')
  const contact = member.contact ?? {}

  const name = onSelect ? (
    <button
      type="button"
      onClick={() => onSelect(member)}
      className="hover:bg-accent focus-visible:ring-ring/50 rounded text-left font-semibold outline-none focus-visible:ring-[3px]"
    >
      {member.name}
    </button>
  ) : (
    <span className="font-semibold">{member.name}</span>
  )

  const words = (
    <>
      {member.primary ? (
        <Badge variant="outline" data-slot="care-team-primary" className="h-5 px-1.5 text-[11px]">
          Primary
        </Badge>
      ) : null}
      {member.onCall ? (
        <Badge
          variant="outline"
          data-slot="care-team-on-call"
          className="border-medkit-normal/40 bg-medkit-normal-soft text-medkit-normal h-5 px-1.5 text-[11px] font-semibold"
        >
          On call
        </Badge>
      ) : null}
    </>
  )

  return (
    <li
      data-slot="care-team-member"
      data-primary={member.primary || undefined}
      className={cn('flex items-start gap-3', rowPad(dense), className)}
      {...props}
    >
      <Avatar className={cn('shrink-0', dense ? 'size-7' : 'size-9')}>
        <AvatarImage src={member.photoUrl} alt="" />
        <AvatarFallback className={dense ? 'text-[11px]' : 'text-xs'}>
          {initials(member.name)}
        </AvatarFallback>
      </Avatar>
      {dense ? (
        <span className="flex min-w-0 flex-1 items-baseline gap-2">
          <span className="min-w-0 shrink-0 truncate">{name}</span>
          <span className="text-muted-foreground min-w-0 truncate text-xs" title={roleLine}>
            {roleLine}
          </span>
          <span className="ml-auto flex shrink-0 items-center gap-1">{words}</span>
        </span>
      ) : (
        <span className="flex min-w-0 flex-1 items-start justify-between gap-3">
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1">{name}</span>
            <span className="text-sm">{roleLine}</span>
            {member.service ? (
              <span className="text-muted-foreground text-xs">{member.service}</span>
            ) : null}
            {contact.phone || contact.pager || contact.email ? (
              <span className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs">
                {contact.phone ? (
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                    className="hover:text-foreground flex items-center gap-1 underline-offset-4 hover:underline"
                  >
                    <Phone aria-hidden="true" className="size-3" />
                    <span className="sr-only">Phone </span>
                    {contact.phone}
                  </a>
                ) : null}
                {contact.pager ? (
                  <span className="flex items-center gap-1">
                    <Radio aria-hidden="true" className="size-3" />
                    <span className="sr-only">Pager </span>
                    {contact.pager}
                  </span>
                ) : null}
                {contact.email ? (
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-foreground flex items-center gap-1 underline-offset-4 hover:underline"
                  >
                    <Mail aria-hidden="true" className="size-3" />
                    <span className="sr-only">Email </span>
                    {contact.email}
                  </a>
                ) : null}
              </span>
            ) : null}
            {member.since ? (
              <span className="text-muted-foreground text-xs">
                Since {formatDate(member.since)}
              </span>
            ) : null}
          </span>
          <span className="flex shrink-0 flex-col items-end gap-1">{words}</span>
        </span>
      )}
    </li>
  )
}

export interface CareTeamCardProps
  extends
    Omit<ComponentProps<typeof Card>, 'title' | 'onSelect'>,
    VariantProps<typeof careTeamCardVariants> {
  members: CareTeamMember[]
  /** `primary` (default): primary members first. `none`: the input order. */
  sort?: 'primary' | 'none'
  /** Show at most this many members behind a "Show N more" control. */
  max?: number
  onSelect?: (member: CareTeamMember) => void
  /** Card title. Defaults to "Care team". */
  title?: ReactNode
  actions?: ReactNode
  loading?: boolean
  loadingRows?: number
}

/** Header line: "4 members · 1 on call". */
export function summarizeCareTeamLine(members: CareTeamMember[]): string {
  if (members.length === 0) return ''
  const onCall = members.filter((m) => m.onCall).length
  const parts = [`${members.length} ${members.length === 1 ? 'member' : 'members'}`]
  if (onCall) parts.push(`${onCall} on call`)
  return parts.join(' · ')
}

export function CareTeamCard({
  members,
  sort = 'primary',
  max,
  onSelect,
  title,
  actions,
  loading = false,
  loadingRows = 3,
  variant,
  dense,
  className,
  ...props
}: CareTeamCardProps) {
  const [expanded, setExpanded] = useState(false)
  const titleId = useId()
  const look: CareTeamCardVariant = variant ?? 'default'
  const isDense = dense ?? false
  const sorted = sort === 'primary' ? sortCareTeam(members) : members
  const limit = max !== undefined && !expanded ? max : sorted.length
  const visible = sorted.slice(0, limit)
  const hidden = sorted.length - visible.length
  const showList = !loading && sorted.length > 0
  const summary = loading ? '' : summarizeCareTeamLine(members)

  return (
    <Card
      role="region"
      aria-labelledby={titleId}
      data-slot="care-team-card"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      className={cn(
        careTeamCardVariants({ variant: look, dense: isDense }),
        (showList || (!loading && members.length === 0)) && 'pb-0',
        className,
      )}
      {...props}
    >
      <CardHeader>
        <CardTitle id={titleId}>{title ?? 'Care team'}</CardTitle>
        {summary ? <CardDescription>{summary}</CardDescription> : null}
        {actions ? <CardAction className="flex items-center gap-2">{actions}</CardAction> : null}
      </CardHeader>
      <CardContent className="px-0">
        {loading ? (
          <div className={cn('flex flex-col gap-3', rowPad(isDense))}>
            {Array.from({ length: loadingRows }, (_, i) => (
              <div key={i} data-slot="care-team-skeleton" className="flex items-center gap-3">
                <Skeleton className={cn('rounded-full', isDense ? 'size-7' : 'size-9')} />
                <div className="flex flex-col gap-1.5">
                  <Skeleton className="h-4 w-36" />
                  {isDense ? null : <Skeleton className="h-3 w-24" />}
                </div>
              </div>
            ))}
          </div>
        ) : null}
        {!loading && members.length === 0 ? (
          <div className="border-t pb-(--card-spacing)">
            <p
              data-slot="care-team-empty"
              className={cn('text-muted-foreground text-sm', rowPad(isDense))}
            >
              No care team recorded
            </p>
          </div>
        ) : null}
        {showList ? (
          <ul aria-labelledby={titleId} className="divide-y border-t">
            {visible.map((member, index) => (
              <CareTeamMemberItem
                key={member.id ?? `${member.name}-${index}`}
                member={member}
                dense={isDense}
                onSelect={onSelect}
              />
            ))}
          </ul>
        ) : null}
        {showList && max !== undefined && sorted.length > max ? (
          <div className="border-t px-(--card-spacing) py-1.5">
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
      </CardContent>
    </Card>
  )
}
