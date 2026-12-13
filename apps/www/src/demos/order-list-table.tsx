import { useState } from 'react'
import type { Order } from '@registry/medkit/lib/medkit'
import {
  OrderListTable,
  type OrderListTableVariant,
} from '@registry/medkit/order-list-table/order-list-table'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: OrderListTableVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'striped', label: 'Striped' },
]

type GroupBy = 'status' | 'kind' | 'none'

// Fictional orders.
const orders: Order[] = [
  {
    id: 'o1',
    kind: 'imaging',
    name: 'Chest X-ray PA',
    detail: 'Query right lower lobe pneumonia',
    priority: 'stat',
    status: 'active',
    orderedAt: '2026-12-13T07:40:00+08:00',
    orderedBy: 'Dr Santos',
    dueAt: '2026-12-13T08:40:00+08:00',
  },
  {
    id: 'o2',
    kind: 'lab',
    name: 'CBC with differential',
    status: 'active',
    orderedAt: '2026-12-12T16:30:00+08:00',
    orderedBy: 'Dr Reyes',
    dueAt: '2026-12-13T06:00:00+08:00',
  },
  {
    id: 'o3',
    kind: 'medication',
    name: 'Ceftriaxone 1 g IV',
    detail: 'Every 24 hours',
    priority: 'urgent',
    orderedAt: '2026-12-13T07:45:00+08:00',
    orderedBy: 'Dr Santos',
    note: 'First dose before transfer to the ward',
  },
  {
    id: 'o4',
    kind: 'nursing',
    name: 'Blood glucose monitoring',
    detail: 'Before meals and at bedtime',
    status: 'active',
    orderedBy: 'Dr Reyes',
  },
  {
    id: 'o5',
    kind: 'medication',
    name: 'Enoxaparin 40 mg SC',
    detail: 'Daily',
    status: 'held',
    note: 'Held for procedure tomorrow',
  },
  {
    id: 'o6',
    kind: 'consult',
    name: 'Cardiology consult',
    detail: 'New atrial fibrillation',
    orderedAt: '2026-12-12T10:00:00+08:00',
    orderedBy: 'Dr Reyes',
  },
  { id: 'o7', kind: 'diet', name: 'Diabetic diet, 1800 kcal', status: 'completed' },
  { id: 'o8', kind: 'lab', name: 'Blood cultures x2', status: 'cancelled' },
]

export function OrderListTableDemo() {
  const [variant, setVariant] = useState<OrderListTableVariant>('default')
  const [dense, setDense] = useState(false)
  const [groupBy, setGroupBy] = useState<GroupBy>('status')
  const [selectedId, setSelectedId] = useState<string | undefined>('o1')
  const selected = orders.find((o) => o.id === selectedId)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Table look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as OrderListTableVariant)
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
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Grouping"
          value={groupBy}
          onValueChange={(value) => {
            if (value) setGroupBy(value as GroupBy)
          }}
        >
          <ToggleGroupItem value="status">By status</ToggleGroupItem>
          <ToggleGroupItem value="kind">By kind</ToggleGroupItem>
          <ToggleGroupItem value="none">One list</ToggleGroupItem>
        </ToggleGroup>
        <span className="text-muted-foreground text-sm" aria-live="polite">
          {selected ? `Selected: ${selected.name}` : 'Select a row'}
        </span>
      </div>

      <OrderListTable
        orders={orders}
        variant={variant}
        dense={dense}
        groupBy={groupBy}
        timeZone="Asia/Manila"
        selectedId={selectedId}
        onSelect={(order) => setSelectedId(order.id)}
        renderActions={() => (
          <Button variant="outline" size="sm">
            Verify
          </Button>
        )}
        caption="Order review (fictional data)"
      />

      <div className="grid gap-4 md:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
        <OrderListTable
          className="max-w-sm"
          orders={orders.slice(0, 3)}
          variant={variant}
          dense={dense}
          groupBy="none"
          timeZone="Asia/Manila"
        />
        <div className="flex flex-col gap-4">
          <OrderListTable orders={[]} variant={variant} dense={dense} />
          <OrderListTable orders={[]} variant={variant} dense={dense} loading loadingRows={2} />
        </div>
      </div>
    </div>
  )
}
