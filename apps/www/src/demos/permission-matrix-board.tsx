import { useState } from 'react'
import {
  PermissionMatrixBoard,
  type PermissionMatrixBoardVariant,
} from '@registry/medkit/permission-matrix-board/permission-matrix-board'
import type { PermissionGrants } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { demoGrants, demoPermissions, demoRoles } from './permission-matrix-data'

const variants: { id: PermissionMatrixBoardVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

export function PermissionMatrixBoardDemo() {
  const [variant, setVariant] = useState<PermissionMatrixBoardVariant>('default')
  const [dense, setDense] = useState(false)
  const [grants, setGrants] = useState<PermissionGrants>(demoGrants)
  const [role, setRole] = useState('nurse')

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Board look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as PermissionMatrixBoardVariant)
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
      </div>

      <PermissionMatrixBoard
        permissions={demoPermissions}
        roles={demoRoles}
        value={grants}
        onValueChange={setGrants}
        role={role}
        onRoleChange={setRole}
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
        <div className="max-w-sm">
          <PermissionMatrixBoard
            title="Narrow: columns stack"
            permissions={demoPermissions.slice(4, 8)}
            roles={demoRoles.slice(1)}
            defaultValue={demoGrants}
            variant={variant}
            dense
          />
        </div>
        <PermissionMatrixBoard
          permissions={[]}
          roles={[]}
          variant={variant}
          dense={dense}
          loading
          loadingRows={2}
        />
      </div>
    </div>
  )
}
