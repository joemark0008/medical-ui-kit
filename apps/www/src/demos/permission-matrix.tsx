import { useState } from 'react'
import {
  PermissionMatrix,
  type PermissionMatrixVariant,
} from '@registry/medkit/permission-matrix/permission-matrix'
import type { PermissionGrants } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { demoGrants, demoPermissions, demoRoles } from './permission-matrix-data'

const variants: { id: PermissionMatrixVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'striped', label: 'Striped' },
]

export function PermissionMatrixDemo() {
  const [variant, setVariant] = useState<PermissionMatrixVariant>('default')
  const [dense, setDense] = useState(false)
  const [grants, setGrants] = useState<PermissionGrants>(demoGrants)
  const [last, setLast] = useState('')

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Matrix look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as PermissionMatrixVariant)
          }}
        >
          {variants.map((v) => (
            <ToggleGroupItem key={v.id} value={v.id}>
              {v.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Toggle size="sm" variant="outline" pressed={dense} onPressedChange={setDense}>
          Dense
        </Toggle>
        <span className="text-muted-foreground text-sm" aria-live="polite">
          {last || 'Tick a box to grant a permission'}
        </span>
      </div>

      <PermissionMatrix
        permissions={demoPermissions}
        roles={demoRoles}
        value={grants}
        onValueChange={(next, change) => {
          setGrants(next)
          const role = demoRoles.find((r) => r.id === change.roleId)?.name
          setLast(
            `${change.granted ? 'Granted' : 'Revoked'} ${change.permissionIds.length} for ${role}`,
          )
        }}
        variant={variant}
        dense={dense}
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => setGrants(demoGrants)}>
              Reset
            </Button>
            <Button size="sm">Save</Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        <PermissionMatrix
          title="Read only"
          permissions={demoPermissions.slice(0, 4)}
          roles={demoRoles.slice(1, 3)}
          value={grants}
          variant={variant}
          dense
          readOnly
        />
        <PermissionMatrix
          permissions={[]}
          roles={[]}
          variant={variant}
          dense={dense}
          loading
          loadingRows={3}
        />
      </div>
    </div>
  )
}
