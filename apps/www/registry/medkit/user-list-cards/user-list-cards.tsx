import { useId, type ComponentProps } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Card, CardAction, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import {
  SystemUserAvatar,
  SystemUserLastSignIn,
  SystemUserMfa,
  SystemUserRoles,
  SystemUserStatusBadge,
  UserListActionsMenu,
  UserListHeader,
  UserListToolbar,
  sortSystemUsers,
  useUserListFilter,
  userListLabel,
  type UserListBaseProps,
} from '@/components/user-list'
import { filterSystemUsers } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * User List (cards): the same SystemUser records, toolbar and actions menu as `user-list`,
 * arranged as a responsive grid of cards. Each card shows the avatar, name, username or email,
 * status, roles, two-factor sign-in and last sign-in, with the menu in its corner.
 */

/**
 * Looks of the grid. A variant changes surfaces, rules and spacing only; content, semantics and
 * behaviour are the same in every one.
 */
export const userListCardsVariants = cva('flex min-w-0 flex-col gap-3', {
  variants: {
    variant: {
      /** Cards on the page background, the house default. */
      default: '',
      /** Muted cards without a shadow, for busy pages. */
      muted:
        '[&_[data-slot=user-list-card]]:bg-muted/50 [&_[data-slot=user-list-card]]:shadow-none',
      /** Borders only, no fill or shadow: for embedding in a card. */
      plain:
        '[&_[data-slot=user-list-card]]:bg-transparent [&_[data-slot=user-list-card]]:shadow-none',
    },
    /** Smaller type and tighter cards. */
    dense: {
      true: 'text-xs [&_[data-slot=user-list-card]]:gap-3 [&_[data-slot=user-list-card]]:py-3',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type UserListCardsVariant = NonNullable<
  VariantProps<typeof userListCardsVariants>['variant']
>

export interface UserListCardsProps
  extends
    UserListBaseProps,
    Omit<ComponentProps<'section'>, 'onSelect' | 'title'>,
    VariantProps<typeof userListCardsVariants> {}

/** System users as a grid of cards with the table's filters and menu; sorted by name. */
export function UserListCards({
  users,
  roles = [],
  actions = [],
  onAction,
  onSelect,
  selectedId,
  loading = false,
  title,
  description,
  headerActions,
  timeZone,
  locale,
  hideToolbar = false,
  defaultStatus,
  defaultRole,
  variant,
  dense,
  className,
  ...props
}: UserListCardsProps) {
  const look: UserListCardsVariant = variant ?? 'default'
  const isDense = dense ?? false
  const titleId = useId()
  const filter = useUserListFilter({ status: defaultStatus, roleId: defaultRole })
  const hasHeader = Boolean(title || description || headerActions)
  const shown = sortSystemUsers(
    filterSystemUsers(users, {
      query: filter.query,
      status: filter.status,
      roleId: filter.roleId,
    }),
    { key: 'name', direction: 'asc' },
  )
  const gridClass = cn(
    'grid gap-3',
    isDense
      ? 'grid-cols-[repeat(auto-fill,minmax(14rem,1fr))]'
      : 'grid-cols-[repeat(auto-fill,minmax(17rem,1fr))]',
  )

  return (
    <section
      data-slot="user-list-cards"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-labelledby={hasHeader ? titleId : undefined}
      aria-label={hasHeader ? undefined : userListLabel.title}
      aria-busy={loading || undefined}
      className={cn(userListCardsVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <UserListHeader
        titleId={titleId}
        title={title}
        description={description}
        actions={headerActions}
      />

      {hideToolbar ? null : (
        <UserListToolbar
          query={filter.query}
          onQueryChange={filter.setQuery}
          status={filter.status}
          onStatusChange={filter.setStatus}
          roleId={filter.roleId}
          onRoleChange={filter.setRoleId}
          roles={roles}
          shown={shown.length}
          total={users.length}
          dense={isDense}
        />
      )}

      {loading ? (
        <div className={gridClass} data-slot="user-list-cards-loading">
          <span className="sr-only">{userListLabel.loading}</span>
          {Array.from({ length: 3 }, (_, i) => (
            <Skeleton key={i} className={isDense ? 'h-32 rounded-xl' : 'h-44 rounded-xl'} />
          ))}
        </div>
      ) : shown.length === 0 ? (
        <p className="text-muted-foreground rounded-xl border border-dashed p-8 text-center text-sm">
          {users.length === 0 ? userListLabel.empty : userListLabel.noMatch}
        </p>
      ) : (
        <ul className={gridClass}>
          {shown.map((user) => {
            const selected = selectedId !== undefined && user.id === selectedId
            const secondary = user.username ? `@${user.username}` : user.email
            return (
              <li key={user.id} className="min-w-0">
                <Card
                  data-slot="user-list-card"
                  data-status={user.status}
                  data-state={selected ? 'selected' : undefined}
                  className={cn(
                    'relative h-full',
                    onSelect && 'hover:bg-muted/40',
                    selected && 'border-primary',
                  )}
                >
                  <CardHeader className={isDense ? 'px-3' : undefined}>
                    <div className="flex min-w-0 items-center gap-3">
                      <SystemUserAvatar user={user} dense={isDense} />
                      <div className="min-w-0">
                        {onSelect ? (
                          <button
                            type="button"
                            data-slot="user-list-card-select"
                            aria-pressed={selected}
                            onClick={() => onSelect(user)}
                            // Stretched over the whole card; the ring draws around the card.
                            className="focus-visible:after:ring-ring/50 block max-w-full truncate text-left font-medium outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-[3px]"
                          >
                            {user.name}
                          </button>
                        ) : (
                          <div className="truncate font-medium">{user.name}</div>
                        )}
                        {secondary ? (
                          <div className="text-muted-foreground truncate text-xs">{secondary}</div>
                        ) : null}
                      </div>
                    </div>
                    {actions.length > 0 ? (
                      <CardAction className="relative z-10">
                        <UserListActionsMenu
                          user={user}
                          actions={actions}
                          onAction={onAction}
                          dense={isDense}
                        />
                      </CardAction>
                    ) : null}
                  </CardHeader>
                  <CardContent className={cn('flex flex-col gap-3', isDense && 'px-3')}>
                    <div className="flex flex-wrap items-center gap-2">
                      <SystemUserStatusBadge status={user.status} />
                      {user.department ? (
                        <span className="text-muted-foreground text-xs">{user.department}</span>
                      ) : null}
                    </div>
                    <SystemUserRoles user={user} roles={roles} />
                    <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm [[data-dense]_&]:text-xs">
                      <dt className="text-muted-foreground">{userListLabel.mfa}</dt>
                      <dd>
                        <SystemUserMfa mfa={user.mfa} />
                      </dd>
                      <dt className="text-muted-foreground">{userListLabel.lastSignIn}</dt>
                      <dd>
                        <SystemUserLastSignIn user={user} locale={locale} timeZone={timeZone} />
                      </dd>
                    </dl>
                  </CardContent>
                </Card>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
