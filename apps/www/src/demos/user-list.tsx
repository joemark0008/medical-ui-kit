import { useState } from 'react'
import { UserPlus } from 'lucide-react'
import { UserList, type UserListVariant } from '@registry/medkit/user-list/user-list'
import type { SystemUser } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { applyDemoAction, demoRoles, demoUserActions, demoUsers } from './user-list-data'

const variants: { id: UserListVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'striped', label: 'Striped' },
  { id: 'plain', label: 'Plain' },
]

export function UserListDemo() {
  const [variant, setVariant] = useState<UserListVariant>('default')
  const [dense, setDense] = useState(false)
  const [users, setUsers] = useState<SystemUser[]>(demoUsers)
  const [selected, setSelected] = useState<SystemUser>()
  const [message, setMessage] = useState('')

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="User list look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as UserListVariant)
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
      <UserList
        variant={variant}
        dense={dense}
        users={users}
        roles={demoRoles}
        actions={demoUserActions}
        timeZone="UTC"
        title="Clinic users"
        description="Everyone who can sign in to the clinic system"
        headerActions={
          <Button size="sm" onClick={() => setMessage('Invite user')}>
            <UserPlus data-icon="inline-start" aria-hidden="true" />
            Invite user
          </Button>
        }
        selectedId={selected?.id}
        onSelect={(user) => {
          setSelected(user)
          setMessage('')
        }}
        onAction={(actionId, user) => {
          const result = applyDemoAction(users, actionId, user)
          setUsers(result.users)
          setMessage(result.message)
        }}
      />
      <p className="text-muted-foreground text-sm" aria-live="polite">
        {message || (selected ? `Selected: ${selected.name}` : 'Open a menu or pick a user.')}
      </p>
    </div>
  )
}
