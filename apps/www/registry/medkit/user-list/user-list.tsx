import { useId, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Ban,
  CircleCheck,
  CirclePause,
  Ellipsis,
  Lock,
  Mail,
  ShieldCheck,
  ShieldOff,
  type LucideIcon,
} from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  filterSystemUsers,
  formatDateTime,
  initials,
  systemUserStatuses,
  systemUserStatusLabel,
  systemUserStatusTone,
  toDate,
  type PermissionRole,
  type StatTone,
  type SystemUser,
  type SystemUserStatus,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * User List: the accounts that can sign in to the application, with their roles, account
 * status, two-factor sign-in and last sign-in. Filter by role and status, search by name,
 * username or email, sort by name or last sign-in, and act on an account from its menu. The
 * application owns inviting, saving and auditing; this component reports what was chosen.
 */

/*
 * Vocabulary. Edit the words here to match the clinic's voice or language.
 */
export const userListLabel = {
  title: 'Users',
  user: 'User',
  roles: 'Roles',
  status: 'Status',
  mfa: 'Two-factor',
  mfaOn: 'On',
  mfaOff: 'Off',
  lastSignIn: 'Last sign-in',
  never: 'Never',
  noRole: 'No role',
  actions: 'Actions',
  actionsFor: (name: string) => `Actions for ${name}`,
  search: 'Search',
  searchHint: 'Name, username or email',
  filterRole: 'Role',
  allRoles: 'All roles',
  filterStatus: 'Status',
  allStatuses: 'All statuses',
  empty: 'No users yet',
  noMatch: 'No users match',
  loading: 'Loading users',
  count: (shown: number, total: number) =>
    shown === total
      ? `${total} ${total === 1 ? 'user' : 'users'}`
      : `${shown} of ${total} ${total === 1 ? 'user' : 'users'}`,
} as const

export { systemUserStatusLabel }

/** Icon per status: the non-colour cue next to the word. */
export const systemUserStatusIcon: Record<SystemUserStatus, LucideIcon> = {
  active: CircleCheck,
  invited: Mail,
  suspended: CirclePause,
  locked: Lock,
  deactivated: Ban,
}

const toneClass: Record<StatTone, string> = {
  neutral: 'text-muted-foreground',
  normal: 'text-medkit-normal',
  abnormal: 'text-medkit-abnormal',
  critical: 'text-medkit-critical',
}

/** Something the application can do to an account ("Reset password", "Suspend"). */
export interface UserListAction {
  id: string
  label: string
  icon?: LucideIcon
  /** Shown in the destructive style, after a separator. */
  destructive?: boolean
  /** Leave the action out of this user's menu (e.g. "Reactivate" for an active user). */
  hidden?: (user: SystemUser) => boolean
  disabled?: (user: SystemUser) => boolean
}

export type UserListSortKey = 'name' | 'lastSignIn'

export interface UserListSort {
  key: UserListSortKey
  direction: 'asc' | 'desc'
}

function signInTime(user: SystemUser): number {
  return user.lastSignInAt === undefined ? -Infinity : toDate(user.lastSignInAt).getTime()
}

/** Sorted copy; users who never signed in count as the oldest. */
export function sortSystemUsers(users: SystemUser[], sort: UserListSort): SystemUser[] {
  const dir = sort.direction === 'asc' ? 1 : -1
  return [...users].sort((a, b) => {
    if (sort.key === 'name') return a.name.localeCompare(b.name) * dir
    const ta = signInTime(a)
    const tb = signInTime(b)
    return ta === tb ? a.name.localeCompare(b.name) : ta < tb ? -dir : dir
  })
}

/** Role names for the user's role ids; unknown ids are shown as they are. */
export function systemUserRoleNames(user: SystemUser, roles: PermissionRole[]): string[] {
  return (user.roleIds ?? []).map((id) => roles.find((role) => role.id === id)?.name ?? id)
}

/** The filter state both designs share: search text, status and role. */
export function useUserListFilter(initial: { status?: SystemUserStatus; roleId?: string } = {}) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<SystemUserStatus | undefined>(initial.status)
  const [roleId, setRoleId] = useState<string | undefined>(initial.roleId)
  return { query, setQuery, status, setStatus, roleId, setRoleId }
}

/** The value the Select carries for "All"; Radix selects cannot carry an empty string. */
const ALL = '__all__'

export interface UserListToolbarProps {
  query: string
  onQueryChange: (query: string) => void
  status?: SystemUserStatus
  onStatusChange: (status: SystemUserStatus | undefined) => void
  roleId?: string
  onRoleChange: (roleId: string | undefined) => void
  roles: PermissionRole[]
  shown: number
  total: number
  dense?: boolean
}

/** Search, role and status filters with a live count. */
export function UserListToolbar({
  query,
  onQueryChange,
  status,
  onStatusChange,
  roleId,
  onRoleChange,
  roles,
  shown,
  total,
  dense = false,
}: UserListToolbarProps) {
  const id = useId()
  return (
    <div data-slot="user-list-toolbar" className="flex flex-wrap items-end gap-3">
      <div className="flex min-w-0 flex-col gap-1.5">
        <Label htmlFor={`${id}-query`}>{userListLabel.search}</Label>
        <Input
          id={`${id}-query`}
          type="search"
          placeholder={userListLabel.searchHint}
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          className={cn('w-60', dense && 'h-8')}
        />
      </div>
      {roles.length > 0 ? (
        <div className="flex min-w-0 flex-col gap-1.5">
          <Label htmlFor={`${id}-role`}>{userListLabel.filterRole}</Label>
          <Select
            value={roleId ?? ALL}
            onValueChange={(value) => onRoleChange(value === ALL ? undefined : value)}
          >
            <SelectTrigger id={`${id}-role`} className="w-44" size={dense ? 'sm' : 'default'}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>{userListLabel.allRoles}</SelectItem>
              {roles.map((role) => (
                <SelectItem key={role.id} value={role.id}>
                  {role.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      ) : null}
      <div className="flex min-w-0 flex-col gap-1.5">
        <Label htmlFor={`${id}-status`}>{userListLabel.filterStatus}</Label>
        <Select
          value={status ?? ALL}
          onValueChange={(value) =>
            onStatusChange(value === ALL ? undefined : (value as SystemUserStatus))
          }
        >
          <SelectTrigger id={`${id}-status`} className="w-40" size={dense ? 'sm' : 'default'}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>{userListLabel.allStatuses}</SelectItem>
            {systemUserStatuses.map((s) => (
              <SelectItem key={s} value={s}>
                {systemUserStatusLabel[s]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <p className="text-muted-foreground ml-auto text-sm" aria-live="polite">
        {userListLabel.count(shown, total)}
      </p>
    </div>
  )
}

/** Avatar with the photo or the initials. */
export function SystemUserAvatar({ user, dense = false }: { user: SystemUser; dense?: boolean }) {
  return (
    <Avatar className={cn('shrink-0', dense ? 'size-7' : 'size-9')}>
      {user.avatarUrl ? <AvatarImage src={user.avatarUrl} alt="" /> : null}
      <AvatarFallback className={dense ? 'text-[11px]' : 'text-xs'}>
        {initials(user.name)}
      </AvatarFallback>
    </Avatar>
  )
}

/** The account status in words with its icon; colour is only the extra cue. */
export function SystemUserStatusBadge({
  status,
  className,
  ...props
}: { status: SystemUserStatus } & ComponentProps<typeof Badge>) {
  const Icon = systemUserStatusIcon[status]
  return (
    <Badge
      variant="outline"
      data-status={status}
      className={cn(toneClass[systemUserStatusTone[status]], className)}
      {...props}
    >
      <Icon aria-hidden="true" data-icon="inline-start" />
      {systemUserStatusLabel[status]}
    </Badge>
  )
}

/** Two-factor sign-in on or off, with an icon. */
export function SystemUserMfa({ mfa }: { mfa?: boolean }) {
  const Icon = mfa ? ShieldCheck : ShieldOff
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap',
        mfa ? 'text-foreground' : 'text-medkit-abnormal',
      )}
    >
      <Icon aria-hidden="true" className="size-3.5 shrink-0" />
      {mfa ? userListLabel.mfaOn : userListLabel.mfaOff}
    </span>
  )
}

/** Last sign-in as a time element, or "Never". */
export function SystemUserLastSignIn({
  user,
  locale,
  timeZone,
}: {
  user: SystemUser
  locale?: string
  timeZone?: string
}) {
  if (user.lastSignInAt === undefined)
    return <span className="text-muted-foreground">{userListLabel.never}</span>
  return (
    <time dateTime={toDate(user.lastSignInAt).toISOString()} className="tabular-nums">
      {formatDateTime(user.lastSignInAt, locale, timeZone)}
    </time>
  )
}

/** Role names as badges, or "No role". */
export function SystemUserRoles({ user, roles }: { user: SystemUser; roles: PermissionRole[] }) {
  const names = systemUserRoleNames(user, roles)
  if (names.length === 0)
    return <span className="text-muted-foreground">{userListLabel.noRole}</span>
  return (
    <ul className="flex flex-wrap gap-1" aria-label={userListLabel.roles}>
      {names.map((name, i) => (
        <li key={`${name}-${i}`}>
          <Badge variant="secondary">{name}</Badge>
        </li>
      ))}
    </ul>
  )
}

export interface UserListActionsMenuProps {
  user: SystemUser
  actions: UserListAction[]
  onAction?: (actionId: string, user: SystemUser) => void
  dense?: boolean
}

/** The per-user menu; renders nothing when no action applies to the user. */
export function UserListActionsMenu({
  user,
  actions,
  onAction,
  dense = false,
}: UserListActionsMenuProps) {
  const visible = actions.filter((action) => !action.hidden?.(user))
  if (visible.length === 0) return null
  const regular = visible.filter((action) => !action.destructive)
  const destructive = visible.filter((action) => action.destructive)

  function item(action: UserListAction) {
    const Icon = action.icon
    return (
      <DropdownMenuItem
        key={action.id}
        variant={action.destructive ? 'destructive' : 'default'}
        disabled={action.disabled?.(user)}
        onSelect={() => onAction?.(action.id, user)}
      >
        {Icon ? <Icon aria-hidden="true" /> : null}
        {action.label}
      </DropdownMenuItem>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size={dense ? 'icon-sm' : 'icon'}
          aria-label={userListLabel.actionsFor(user.name)}
          onClick={(e) => e.stopPropagation()}
        >
          <Ellipsis aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      {/* React events bubble through the portal; keep menu clicks from selecting the row. */}
      <DropdownMenuContent align="end" className="min-w-48" onClick={(e) => e.stopPropagation()}>
        <DropdownMenuLabel className="truncate">{user.name}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {regular.map(item)}
        {regular.length > 0 && destructive.length > 0 ? <DropdownMenuSeparator /> : null}
        {destructive.map(item)}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/**
 * Looks of the table. A variant changes surfaces, rules and spacing only; columns, semantics
 * and behaviour are the same in every one. To add a look, add a key here and in `rowVariant`.
 */
export const userListVariants = cva('flex min-w-0 flex-col gap-3', {
  variants: {
    variant: {
      /** Framed card, the house default. */
      default:
        '[&_[data-slot=user-list-frame]]:bg-card [&_[data-slot=user-list-frame]]:overflow-hidden [&_[data-slot=user-list-frame]]:rounded-xl [&_[data-slot=user-list-frame]]:border',
      /** Framed, with alternate rows tinted for long lists. */
      striped:
        '[&_[data-slot=user-list-frame]]:bg-card [&_[data-slot=user-list-frame]]:overflow-hidden [&_[data-slot=user-list-frame]]:rounded-xl [&_[data-slot=user-list-frame]]:border',
      /** No frame or background: for embedding in a card or a page section. */
      plain: '',
    },
    /** Smaller type and tighter cells. */
    dense: {
      true: 'text-xs [&_td]:py-1 [&_th]:h-8',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type UserListVariant = NonNullable<VariantProps<typeof userListVariants>['variant']>

const rowVariant: Record<UserListVariant, string> = {
  default: '',
  striped: 'even:bg-muted/40',
  plain: '',
}

/** Props both designs share, so a consumer swaps designs without reshaping data. */
export interface UserListBaseProps {
  users: SystemUser[]
  /** Roles the users' `roleIds` point at; also fill the role filter. */
  roles?: PermissionRole[]
  /** Items of each user's menu. */
  actions?: UserListAction[]
  onAction?: (actionId: string, user: SystemUser) => void
  /** Makes rows (cards) interactive: click, Enter, Space. */
  onSelect?: (user: SystemUser) => void
  /** Row (card) marked as selected. */
  selectedId?: string
  loading?: boolean
  title?: ReactNode
  description?: ReactNode
  /** Buttons beside the title, e.g. "Invite user". */
  headerActions?: ReactNode
  /** Zone the sign-in times are shown in; defaults to the viewer's. */
  timeZone?: string
  locale?: string
  /** Hide the search and filters. */
  hideToolbar?: boolean
  defaultStatus?: SystemUserStatus
  defaultRole?: string
}

export interface UserListProps
  extends
    UserListBaseProps,
    Omit<ComponentProps<'section'>, 'onSelect' | 'title'>,
    VariantProps<typeof userListVariants> {
  caption?: ReactNode
  /** Initial sort; defaults to name A–Z. */
  defaultSort?: UserListSort
}

/** Title, description and header actions, when any is given. */
export function UserListHeader({
  titleId,
  title,
  description,
  actions,
}: {
  titleId: string
  title?: ReactNode
  description?: ReactNode
  actions?: ReactNode
}) {
  if (!title && !description && !actions) return null
  return (
    <div data-slot="user-list-header" className="flex flex-wrap items-start gap-3">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div id={titleId} className="leading-none font-semibold">
          {title ?? userListLabel.title}
        </div>
        {description ? <p className="text-muted-foreground text-sm">{description}</p> : null}
      </div>
      {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
    </div>
  )
}

const headClass = 'text-muted-foreground text-xs font-semibold tracking-wider uppercase'

/** System users as a table with filters, sorting and a menu of actions per user. */
export function UserList({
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
  caption,
  defaultSort = { key: 'name', direction: 'asc' },
  variant,
  dense,
  className,
  ...props
}: UserListProps) {
  const look: UserListVariant = variant ?? 'default'
  const isDense = dense ?? false
  const titleId = useId()
  const filter = useUserListFilter({ status: defaultStatus, roleId: defaultRole })
  const [sort, setSort] = useState<UserListSort>(defaultSort)
  const hasHeader = Boolean(title || description || headerActions)
  const hasActions = actions.length > 0
  const columnCount = hasActions ? 6 : 5

  const rows = sortSystemUsers(
    filterSystemUsers(users, {
      query: filter.query,
      status: filter.status,
      roleId: filter.roleId,
    }),
    sort,
  )

  function toggleSort(key: UserListSortKey) {
    setSort((current) =>
      current.key === key
        ? { key, direction: current.direction === 'asc' ? 'desc' : 'asc' }
        : { key, direction: key === 'lastSignIn' ? 'desc' : 'asc' },
    )
  }

  function header(label: string, key?: UserListSortKey, className?: string) {
    if (!key) return <TableHead className={cn(headClass, className)}>{label}</TableHead>
    const active = sort.key === key
    const ariaSort = active ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'
    const Icon = active ? (sort.direction === 'asc' ? ArrowUp : ArrowDown) : ArrowUpDown
    return (
      <TableHead aria-sort={ariaSort} className={cn(headClass, className)}>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="-ml-2.5 h-8 text-xs font-semibold tracking-wider uppercase"
          onClick={() => toggleSort(key)}
        >
          {label}
          <Icon aria-hidden="true" data-icon="inline-end" className="text-muted-foreground" />
        </Button>
      </TableHead>
    )
  }

  function rowKeyDown(event: KeyboardEvent<HTMLTableRowElement>, user: SystemUser) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(user)
    }
  }

  return (
    <section
      data-slot="user-list"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-labelledby={hasHeader ? titleId : undefined}
      aria-label={
        hasHeader ? undefined : typeof caption === 'string' ? caption : userListLabel.title
      }
      aria-busy={loading || undefined}
      className={cn(userListVariants({ variant: look, dense: isDense }), className)}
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
          shown={rows.length}
          total={users.length}
          dense={isDense}
        />
      )}

      <div data-slot="user-list-frame">
        <Table>
          {caption ? <TableCaption>{caption}</TableCaption> : null}
          <TableHeader>
            <TableRow>
              {header(userListLabel.user, 'name')}
              {header(userListLabel.roles)}
              {header(userListLabel.status)}
              {header(userListLabel.mfa)}
              {header(userListLabel.lastSignIn, 'lastSignIn')}
              {hasActions ? (
                <TableHead className="w-12">
                  <span className="sr-only">{userListLabel.actions}</span>
                </TableHead>
              ) : null}
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              Array.from({ length: 4 }, (_, i) => (
                <TableRow key={i} data-slot="user-list-skeleton">
                  <TableCell colSpan={columnCount}>
                    <span className="sr-only">{i === 0 ? userListLabel.loading : null}</span>
                    <Skeleton className={isDense ? 'h-6 w-full' : 'h-9 w-full'} />
                  </TableCell>
                </TableRow>
              ))
            ) : rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columnCount} className="text-muted-foreground h-24 text-center">
                  {users.length === 0 ? userListLabel.empty : userListLabel.noMatch}
                </TableCell>
              </TableRow>
            ) : (
              rows.map((user) => {
                const selected = selectedId !== undefined && user.id === selectedId
                const secondary = user.username ? `@${user.username}` : user.email
                return (
                  <TableRow
                    key={user.id}
                    data-status={user.status}
                    data-state={selected ? 'selected' : undefined}
                    aria-selected={onSelect ? selected : undefined}
                    tabIndex={onSelect ? 0 : undefined}
                    onClick={onSelect ? () => onSelect(user) : undefined}
                    onKeyDown={onSelect ? (e) => rowKeyDown(e, user) : undefined}
                    className={cn(
                      rowVariant[look],
                      onSelect && 'focus-visible:bg-muted/50 cursor-pointer outline-none',
                    )}
                  >
                    <TableCell>
                      <div className="flex min-w-0 items-center gap-3">
                        <SystemUserAvatar user={user} dense={isDense} />
                        <div className="min-w-0">
                          <span className="block truncate font-medium">{user.name}</span>
                          {secondary ? (
                            <span className="text-muted-foreground block truncate text-xs">
                              {secondary}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="whitespace-normal">
                      <SystemUserRoles user={user} roles={roles} />
                    </TableCell>
                    <TableCell>
                      <SystemUserStatusBadge status={user.status} />
                    </TableCell>
                    <TableCell>
                      <SystemUserMfa mfa={user.mfa} />
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <SystemUserLastSignIn user={user} locale={locale} timeZone={timeZone} />
                    </TableCell>
                    {hasActions ? (
                      <TableCell className="text-right">
                        <UserListActionsMenu
                          user={user}
                          actions={actions}
                          onAction={onAction}
                          dense={isDense}
                        />
                      </TableCell>
                    ) : null}
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>
    </section>
  )
}
