import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Lock, ShieldAlert } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  groupPermissions,
  hasPermissionGrant,
  setPermissionGrant,
  type Permission,
  type PermissionGrants,
  type PermissionRole,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Permission Matrix: which role may do what in the application. Permissions are rows grouped
 * by module, roles are columns, and every cell is a checkbox. A group row grants or revokes a
 * whole module for a role. The application owns the catalogue, the roles and saving; this
 * component reports the new grants through `onValueChange`.
 */

/*
 * Vocabulary. Edit the words here to match the clinic's voice or language.
 */
export const permissionMatrixLabel = {
  title: 'Role permissions',
  permission: 'Permission',
  sensitive: 'Sensitive',
  locked: 'Locked',
  lockedHint: 'Managed by the system',
  noPermissions: 'No permissions defined',
  noRoles: 'No roles defined',
  summary: (permissions: number, roles: number) =>
    `${permissions} ${permissions === 1 ? 'permission' : 'permissions'} · ${roles} ${
      roles === 1 ? 'role' : 'roles'
    }`,
  count: (granted: number, total: number) => `${granted} of ${total}`,
  cell: (permission: string, role: string) => `${permission} for ${role}`,
  group: (group: string, role: string) => `All ${group} permissions for ${role}`,
} as const

/** What changed in one edit: the permissions granted to or revoked from one role. */
export interface PermissionChange {
  roleId: string
  permissionIds: string[]
  granted: boolean
}

/**
 * Looks of the matrix. A variant changes surfaces and rules only: rows, columns, words and
 * behaviour are the same in every one. Applied on the shadcn `Card`. Add a look by adding a key.
 */
export const permissionMatrixVariants = cva('gap-3', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: '',
      /** No frame, no surface: for a settings page that has its own. */
      plain: 'bg-transparent py-0 shadow-none ring-0 [--card-spacing:0px]',
      /** Zebra permission rows for wide catalogues. */
      striped: '[&_[data-slot=permission-row]:nth-child(even)]:bg-muted/40',
    },
    /** Tighter rows; descriptions hidden. */
    dense: {
      true: '[&_[data-slot=table-cell]]:py-1 [&_[data-slot=table-head]]:h-8',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type PermissionMatrixVariant = NonNullable<
  VariantProps<typeof permissionMatrixVariants>['variant']
>

export interface PermissionMatrixProps
  extends
    Omit<ComponentProps<typeof Card>, 'title' | 'defaultValue'>,
    VariantProps<typeof permissionMatrixVariants> {
  /** The catalogue, in display order; `group` makes the module rows. */
  permissions: Permission[]
  /** The roles, in column order. */
  roles: PermissionRole[]
  /** Controlled grants (role id → permission ids). */
  value?: PermissionGrants
  /** Initial grants when uncontrolled. */
  defaultValue?: PermissionGrants
  /** Called on every edit with the new grants and what changed. */
  onValueChange?: (grants: PermissionGrants, change: PermissionChange) => void
  /** Show the grants without allowing changes. */
  readOnly?: boolean
  title?: ReactNode
  /** Defaults to the permission and role counts. */
  description?: ReactNode
  /** Buttons in the header (Save, Add role). */
  actions?: ReactNode
  loading?: boolean
  loadingRows?: number
}

/** Hook shared by both designs: controlled or uncontrolled grants. */
export function usePermissionGrants(
  value: PermissionGrants | undefined,
  defaultValue: PermissionGrants | undefined,
  onValueChange: PermissionMatrixProps['onValueChange'],
) {
  const [own, setOwn] = useState<PermissionGrants>(defaultValue ?? {})
  const grants = value ?? own
  const change = (roleId: string, permissionIds: string[], granted: boolean) => {
    if (permissionIds.length === 0) return
    const next = setPermissionGrant(grants, roleId, permissionIds, granted)
    if (value === undefined) setOwn(next)
    onValueChange?.(next, { roleId, permissionIds, granted })
  }
  return [grants, change] as const
}

/** The "Sensitive" cue: an icon and the word, never colour alone. */
export function PermissionSensitiveBadge({ className, ...props }: ComponentProps<typeof Badge>) {
  return (
    <Badge
      variant="outline"
      data-slot="permission-sensitive"
      className={cn(
        'text-medkit-abnormal border-medkit-abnormal/40 bg-medkit-abnormal/10 h-5 gap-1 px-1.5 text-[11px] font-semibold',
        className,
      )}
      {...props}
    >
      <ShieldAlert aria-hidden="true" />
      {permissionMatrixLabel.sensitive}
    </Badge>
  )
}

export function PermissionMatrix({
  permissions,
  roles,
  value,
  defaultValue,
  onValueChange,
  readOnly = false,
  title,
  description,
  actions,
  loading = false,
  loadingRows = 4,
  variant,
  dense,
  className,
  ...props
}: PermissionMatrixProps) {
  const titleId = useId()
  const look: PermissionMatrixVariant = variant ?? 'default'
  const isDense = dense ?? false
  const [grants, change] = usePermissionGrants(value, defaultValue, onValueChange)
  const groups = groupPermissions(permissions)
  const summary =
    description ??
    (loading ? null : permissionMatrixLabel.summary(permissions.length, roles.length))

  return (
    <Card
      role="region"
      aria-labelledby={titleId}
      data-slot="permission-matrix"
      data-variant={look}
      data-dense={isDense || undefined}
      aria-busy={loading || undefined}
      className={cn(permissionMatrixVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <CardHeader>
        <CardTitle id={titleId}>{title ?? permissionMatrixLabel.title}</CardTitle>
        {summary ? <CardDescription>{summary}</CardDescription> : null}
        {actions ? <CardAction className="flex items-center gap-2">{actions}</CardAction> : null}
      </CardHeader>
      <CardContent>
        {loading ? (
          <div data-slot="permission-skeleton" className="flex flex-col gap-2">
            <Skeleton className="h-8 w-full" />
            {Array.from({ length: loadingRows }, (_, i) => (
              <Skeleton key={i} className={isDense ? 'h-7 w-full' : 'h-10 w-full'} />
            ))}
          </div>
        ) : permissions.length === 0 || roles.length === 0 ? (
          <p data-slot="permission-empty" className="text-muted-foreground text-sm">
            {permissions.length === 0
              ? permissionMatrixLabel.noPermissions
              : permissionMatrixLabel.noRoles}
          </p>
        ) : (
          <Table aria-labelledby={titleId}>
            <TableHeader>
              <TableRow>
                <TableHead scope="col" className="min-w-48">
                  {permissionMatrixLabel.permission}
                </TableHead>
                {roles.map((role) => {
                  const granted = permissions.filter((p) =>
                    hasPermissionGrant(grants, role.id, p.id),
                  ).length
                  return (
                    <TableHead
                      key={role.id}
                      scope="col"
                      data-slot="permission-role"
                      className="h-auto min-w-24 py-2 text-center align-bottom whitespace-normal"
                    >
                      <span className="flex flex-col items-center gap-0.5">
                        <span className="flex items-center gap-1">
                          {role.locked ? (
                            <Lock
                              aria-label={permissionMatrixLabel.locked}
                              role="img"
                              className="text-muted-foreground size-3.5 shrink-0"
                            />
                          ) : null}
                          <span title={role.description}>{role.name}</span>
                        </span>
                        <span className="text-muted-foreground text-xs font-normal tabular-nums">
                          {permissionMatrixLabel.count(granted, permissions.length)}
                        </span>
                      </span>
                    </TableHead>
                  )
                })}
              </TableRow>
            </TableHeader>
            {groups.map((group) => (
              <TableBody key={group.name} data-slot="permission-group">
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead
                    scope="rowgroup"
                    className="text-muted-foreground text-[11px] font-semibold tracking-[0.08em] uppercase"
                  >
                    {group.name}
                  </TableHead>
                  {roles.map((role) => {
                    const ids = group.permissions.map((p) => p.id)
                    const count = ids.filter((id) => hasPermissionGrant(grants, role.id, id)).length
                    const state =
                      count === 0 ? false : count === ids.length ? true : ('indeterminate' as const)
                    return (
                      <TableCell key={role.id} className="text-center">
                        <Checkbox
                          checked={state}
                          disabled={readOnly || role.locked}
                          aria-label={permissionMatrixLabel.group(group.name, role.name)}
                          onCheckedChange={() => change(role.id, ids, state !== true)}
                          className={cn(
                            'mx-auto',
                            'data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground data-[state=indeterminate]:[&_svg]:hidden data-[state=indeterminate]:before:absolute data-[state=indeterminate]:before:h-0.5 data-[state=indeterminate]:before:w-2 data-[state=indeterminate]:before:rounded-full data-[state=indeterminate]:before:bg-current',
                          )}
                        />
                      </TableCell>
                    )
                  })}
                </TableRow>
                {group.permissions.map((permission) => (
                  <TableRow
                    key={permission.id}
                    data-slot="permission-row"
                    data-sensitive={permission.sensitive || undefined}
                  >
                    <TableHead scope="row" className="h-auto py-2 font-normal whitespace-normal">
                      <span className="flex flex-col gap-0.5">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-foreground font-medium">{permission.label}</span>
                          {permission.sensitive ? <PermissionSensitiveBadge /> : null}
                        </span>
                        {!isDense && permission.description ? (
                          <span className="text-muted-foreground text-xs">
                            {permission.description}
                          </span>
                        ) : null}
                      </span>
                    </TableHead>
                    {roles.map((role) => {
                      const checked = hasPermissionGrant(grants, role.id, permission.id)
                      return (
                        <TableCell key={role.id} className="text-center">
                          <Checkbox
                            checked={checked}
                            disabled={readOnly || role.locked}
                            aria-label={permissionMatrixLabel.cell(permission.label, role.name)}
                            onCheckedChange={(next) =>
                              change(role.id, [permission.id], next === true)
                            }
                            className="mx-auto"
                          />
                        </TableCell>
                      )
                    })}
                  </TableRow>
                ))}
              </TableBody>
            ))}
          </Table>
        )}
      </CardContent>
    </Card>
  )
}
