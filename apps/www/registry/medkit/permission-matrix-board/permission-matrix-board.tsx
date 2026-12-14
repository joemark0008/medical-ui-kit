import { useId, useRef, useState, type DragEvent } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ArrowLeft, ArrowRight, GripVertical, Lock } from 'lucide-react'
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
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  PermissionSensitiveBadge,
  permissionMatrixLabel,
  usePermissionGrants,
  type PermissionMatrixProps,
} from '@/components/permission-matrix'
import {
  groupPermissions,
  hasPermissionGrant,
  type Permission,
  type PermissionRole,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Permission Matrix, board design: the same `Permission`/`PermissionRole` records and grants
 * as `permission-matrix`, one role at a time. Tabs pick the role; the permissions it lacks sit
 * in "Available" and the ones it has in "Granted". Drag a card across to grant or revoke it,
 * or use the card's button (keyboard and touch). A polite live region says what changed.
 */

/*
 * Vocabulary. Edit the words here to match the clinic's voice or language.
 */
export const permissionMatrixBoardLabel = {
  roles: 'Roles',
  available: 'Available',
  granted: 'Granted',
  grant: 'Grant',
  revoke: 'Revoke',
  grantAll: 'Grant all',
  revokeAll: 'Revoke all',
  emptyAvailable: 'Every permission is granted',
  emptyGranted: 'Drop permissions here to grant them',
  locked: 'Locked: managed by the system',
  dragHint: 'Drag a card to the other column, or use its button.',
  announce: (granted: boolean, labels: string[], role: string) =>
    granted
      ? `Granted ${labels.length === 1 ? labels[0] : `${labels.length} permissions`} to ${role}`
      : `Revoked ${labels.length === 1 ? labels[0] : `${labels.length} permissions`} from ${role}`,
} as const

/**
 * Looks of the board. A variant changes the frame only: tabs, columns, cards, words and
 * behaviour are the same in every one. Applied on the shadcn `Card`. Add a look by adding a key.
 */
export const permissionMatrixBoardVariants = cva('@container/permissions gap-3', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: '',
      /** No frame, no surface: for a settings page that has its own. */
      plain: 'bg-transparent py-0 shadow-none ring-0 [--card-spacing:0px]',
      /** Ring only, no surface fill. */
      outline: 'bg-transparent shadow-none',
    },
    /** Smaller cards (label and cue only) and tighter spacing. */
    dense: {
      true: '[--card-spacing:--spacing(3)]',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type PermissionMatrixBoardVariant = NonNullable<
  VariantProps<typeof permissionMatrixBoardVariants>['variant']
>

export type PermissionMatrixBoardProps = Omit<PermissionMatrixProps, 'variant' | 'dense'> &
  VariantProps<typeof permissionMatrixBoardVariants> & {
    /** Controlled active role id. */
    role?: string
    /** Initial role when uncontrolled; defaults to the first. */
    defaultRole?: string
    onRoleChange?: (roleId: string) => void
  }

const dragType = 'application/x-medkit-permission'

export function PermissionMatrixBoard({
  permissions,
  roles,
  value,
  defaultValue,
  onValueChange,
  readOnly = false,
  role,
  defaultRole,
  onRoleChange,
  title,
  description,
  actions,
  loading = false,
  loadingRows = 3,
  variant,
  dense,
  className,
  ...props
}: PermissionMatrixBoardProps) {
  const titleId = useId()
  const look: PermissionMatrixBoardVariant = variant ?? 'default'
  const isDense = dense ?? false
  const [grants, change] = usePermissionGrants(value, defaultValue, onValueChange)
  const [ownRole, setOwnRole] = useState(defaultRole)
  const activeId = role ?? ownRole ?? roles[0]?.id
  const active = roles.find((r) => r.id === activeId) ?? roles[0]
  const [announcement, setAnnouncement] = useState('')

  const move = (ids: string[], granted: boolean) => {
    if (!active || readOnly || active.locked || ids.length === 0) return
    change(active.id, ids, granted)
    const labels = ids.map((id) => permissions.find((p) => p.id === id)?.label ?? id)
    setAnnouncement(permissionMatrixBoardLabel.announce(granted, labels, active.name))
  }

  const selectRole = (id: string) => {
    if (role === undefined) setOwnRole(id)
    onRoleChange?.(id)
  }

  const summary =
    description ??
    (loading || !active
      ? null
      : active.locked
        ? permissionMatrixBoardLabel.locked
        : (active.description ?? permissionMatrixBoardLabel.dragHint))

  const editable = !!active && !readOnly && !active.locked
  const granted = active
    ? permissions.filter((p) => hasPermissionGrant(grants, active.id, p.id))
    : []
  const available = active
    ? permissions.filter((p) => !hasPermissionGrant(grants, active.id, p.id))
    : []

  return (
    <Card
      role="region"
      aria-labelledby={titleId}
      data-slot="permission-matrix-board"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      className={cn(permissionMatrixBoardVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <CardHeader>
        <CardTitle id={titleId}>{title ?? permissionMatrixLabel.title}</CardTitle>
        {summary ? <CardDescription>{summary}</CardDescription> : null}
        {actions ? <CardAction className="flex items-center gap-2">{actions}</CardAction> : null}
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {loading ? (
          <div className="grid gap-3 @xl/permissions:grid-cols-2">
            {[0, 1].map((column) => (
              <div
                key={column}
                data-slot="permission-board-skeleton"
                className="bg-muted/50 flex flex-col gap-2 rounded-lg p-2"
              >
                <Skeleton className="h-3 w-20" />
                {Array.from({ length: loadingRows }, (_, i) => (
                  <Skeleton key={i} className={isDense ? 'h-8' : 'h-12'} />
                ))}
              </div>
            ))}
          </div>
        ) : permissions.length === 0 || roles.length === 0 || !active ? (
          <p data-slot="permission-empty" className="text-muted-foreground text-sm">
            {permissions.length === 0
              ? permissionMatrixLabel.noPermissions
              : permissionMatrixLabel.noRoles}
          </p>
        ) : (
          <>
            <Tabs value={active.id} onValueChange={selectRole}>
              <TabsList
                aria-label={permissionMatrixBoardLabel.roles}
                className="h-auto max-w-full flex-wrap justify-start"
              >
                {roles.map((r) => (
                  <TabsTrigger key={r.id} value={r.id} className="gap-1.5">
                    {r.locked ? (
                      <Lock role="img" aria-label={permissionMatrixLabel.locked} />
                    ) : null}
                    {r.name}
                    <span className="text-muted-foreground text-xs tabular-nums">
                      {permissions.filter((p) => hasPermissionGrant(grants, r.id, p.id)).length}
                    </span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
            <div className="grid gap-3 @xl/permissions:grid-cols-2">
              <PermissionColumn
                kind="available"
                permissions={available}
                role={active}
                editable={editable}
                dense={isDense}
                onMove={move}
              />
              <PermissionColumn
                kind="granted"
                permissions={granted}
                role={active}
                editable={editable}
                dense={isDense}
                onMove={move}
              />
            </div>
          </>
        )}
        <p data-slot="permission-announcement" aria-live="polite" className="sr-only">
          {announcement}
        </p>
      </CardContent>
    </Card>
  )
}

/** The id being dragged, for browsers or tests whose drop event carries no data. */
let draggingId: string | null = null

function PermissionColumn({
  kind,
  permissions,
  role,
  editable,
  dense,
  onMove,
}: {
  kind: 'available' | 'granted'
  permissions: Permission[]
  role: PermissionRole
  editable: boolean
  dense: boolean
  onMove: (ids: string[], granted: boolean) => void
}) {
  const headingId = useId()
  const [over, setOver] = useState(false)
  const depth = useRef(0)
  const toGranted = kind === 'available'
  const label = permissionMatrixBoardLabel[kind]
  const groups = groupPermissions(permissions)

  const dropProps = editable
    ? {
        onDragEnter: (event: DragEvent) => {
          event.preventDefault()
          depth.current += 1
          setOver(true)
        },
        onDragOver: (event: DragEvent) => {
          event.preventDefault()
          if (event.dataTransfer) event.dataTransfer.dropEffect = 'move'
        },
        onDragLeave: () => {
          depth.current = Math.max(0, depth.current - 1)
          if (depth.current === 0) setOver(false)
        },
        onDrop: (event: DragEvent) => {
          event.preventDefault()
          depth.current = 0
          setOver(false)
          const id = event.dataTransfer?.getData(dragType) || draggingId
          draggingId = null
          if (!id) return
          // Dropping on its own column changes nothing; on the other one, grant to this side.
          if (permissions.some((p) => p.id === id)) return
          onMove([id], kind === 'granted')
        },
      }
    : {}

  return (
    <section
      data-slot="permission-board-column"
      data-column={kind}
      data-drop-target={over || undefined}
      aria-labelledby={headingId}
      className={cn(
        'bg-muted/50 flex min-h-32 min-w-0 flex-col gap-2 rounded-lg border-2 border-transparent p-2 transition-colors',
        over && 'border-primary/60 border-dashed bg-primary/5',
      )}
      {...dropProps}
    >
      <div className="flex items-center justify-between gap-2 px-1">
        <h3
          id={headingId}
          className="text-muted-foreground text-[11px] font-semibold tracking-[0.08em] uppercase"
        >
          {label}{' '}
          <span data-slot="permission-board-count" className="tabular-nums">
            {permissions.length}
          </span>
        </h3>
        {editable && permissions.length > 0 ? (
          <Button
            type="button"
            variant="ghost"
            size="xs"
            aria-label={
              toGranted
                ? `${permissionMatrixBoardLabel.grantAll} to ${role.name}`
                : `${permissionMatrixBoardLabel.revokeAll} from ${role.name}`
            }
            onClick={() =>
              onMove(
                permissions.map((p) => p.id),
                toGranted,
              )
            }
          >
            {toGranted ? permissionMatrixBoardLabel.grantAll : permissionMatrixBoardLabel.revokeAll}
          </Button>
        ) : null}
      </div>
      {permissions.length === 0 ? (
        <p className="text-muted-foreground px-1 py-4 text-center text-xs">
          {toGranted
            ? permissionMatrixBoardLabel.emptyAvailable
            : permissionMatrixBoardLabel.emptyGranted}
        </p>
      ) : (
        groups.map((group) => (
          <div
            key={group.name}
            data-slot="permission-board-group"
            className="flex flex-col gap-1.5"
          >
            <span className="text-muted-foreground px-1 text-xs font-medium">{group.name}</span>
            <ul aria-label={`${label}: ${group.name}`} className="flex flex-col gap-1.5">
              {group.permissions.map((permission) => (
                <PermissionCard
                  key={permission.id}
                  permission={permission}
                  role={role}
                  toGranted={toGranted}
                  editable={editable}
                  dense={dense}
                  onMove={onMove}
                />
              ))}
            </ul>
          </div>
        ))
      )}
    </section>
  )
}

function PermissionCard({
  permission,
  role,
  toGranted,
  editable,
  dense,
  onMove,
}: {
  permission: Permission
  role: PermissionRole
  toGranted: boolean
  editable: boolean
  dense: boolean
  onMove: (ids: string[], granted: boolean) => void
}) {
  const [dragging, setDragging] = useState(false)
  const action = toGranted ? permissionMatrixBoardLabel.grant : permissionMatrixBoardLabel.revoke

  return (
    <li
      data-slot="permission-board-card"
      data-permission={permission.id}
      data-sensitive={permission.sensitive || undefined}
      data-dragging={dragging || undefined}
      draggable={editable}
      onDragStart={
        editable
          ? (event) => {
              draggingId = permission.id
              setDragging(true)
              if (event.dataTransfer) {
                event.dataTransfer.effectAllowed = 'move'
                event.dataTransfer.setData(dragType, permission.id)
                event.dataTransfer.setData('text/plain', permission.label)
              }
            }
          : undefined
      }
      onDragEnd={() => {
        setDragging(false)
        draggingId = null
      }}
      className={cn(
        'bg-card text-card-foreground flex items-center gap-2 rounded-md border shadow-xs',
        dense ? 'px-2 py-1' : 'px-2 py-2',
        editable && 'cursor-grab active:cursor-grabbing',
        dragging && 'opacity-50',
        permission.sensitive && 'border-l-medkit-abnormal border-l-4',
      )}
    >
      {editable ? (
        <GripVertical aria-hidden="true" className="text-muted-foreground size-4 shrink-0" />
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium [overflow-wrap:anywhere]">{permission.label}</span>
          {permission.sensitive ? <PermissionSensitiveBadge /> : null}
        </span>
        {!dense && permission.description ? (
          <span className="text-muted-foreground text-xs">{permission.description}</span>
        ) : null}
      </div>
      {editable ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={`${action} ${permission.label} ${toGranted ? 'to' : 'from'} ${role.name}`}
          title={action}
          onClick={() => onMove([permission.id], toGranted)}
        >
          {toGranted ? <ArrowRight aria-hidden="true" /> : <ArrowLeft aria-hidden="true" />}
        </Button>
      ) : null}
    </li>
  )
}
