import { useState } from 'react'
import { OrderList, type OrderListVariant } from '@registry/medkit/order-list/order-list'
import type { Order } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: OrderListVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

const groupings: { id: 'kind' | 'status' | 'none'; label: string }[] = [
  { id: 'kind', label: 'By kind' },
  { id: 'status', label: 'By status' },
  { id: 'none', label: 'As entered' },
]

// Fictional chart.
const orders: Order[] = [
  {
    id: 'o1',
    kind: 'medication',
    name: 'Insulin glargine 12 units',
    detail: 'Subcut at bedtime',
    priority: 'stat',
    status: 'active',
    orderedBy: 'Dr Reyes',
    orderedAt: '2026-12-12T08:05:00Z',
  },
  {
    id: 'o2',
    kind: 'medication',
    name: 'Warfarin 3 mg',
    detail: 'PO daily',
    status: 'held',
    orderedBy: 'Dr Santos',
    orderedAt: '2026-12-09T10:00:00Z',
    note: 'Held 5 days before colonoscopy',
  },
  {
    id: 'o3',
    kind: 'lab',
    name: 'Troponin',
    detail: 'Repeat at 6 hours',
    priority: 'urgent',
    status: 'active',
    orderedBy: 'Dr Reyes',
    orderedAt: '2026-12-12T08:10:00Z',
    dueAt: '2026-12-12T14:10:00Z',
  },
  {
    id: 'o4',
    kind: 'lab',
    name: 'CBC with differential',
    detail: 'Venous, once',
    orderedBy: 'Dr Reyes',
    orderedAt: '2026-12-12T08:10:00Z',
  },
  {
    id: 'o5',
    kind: 'imaging',
    name: 'Chest X-ray PA',
    status: 'completed',
    orderedBy: 'Dr Reyes',
    orderedAt: '2026-12-12T08:12:00Z',
    note: 'Reported 09:40',
  },
  {
    id: 'o6',
    kind: 'procedure',
    name: 'Colonoscopy',
    detail: 'Endoscopy suite, bowel prep from 18:00',
    status: 'pending',
    orderedBy: 'Dr Santos',
    orderedAt: '2026-12-10T15:30:00Z',
    dueAt: '2026-12-14T09:00:00Z',
  },
  {
    id: 'o7',
    kind: 'diet',
    name: 'Nil by mouth from midnight',
    status: 'active',
    orderedBy: 'Dr Santos',
    orderedAt: '2026-12-12T09:00:00Z',
  },
  {
    id: 'o8',
    kind: 'nursing',
    name: 'Observations 4-hourly',
    status: 'active',
    orderedBy: 'Dr Reyes',
  },
  {
    id: 'o9',
    kind: 'consult',
    name: 'Dietitian review',
    detail: 'Newly started insulin',
    status: 'pending',
    orderedBy: 'Dr Reyes',
    orderedAt: '2026-12-12T08:20:00Z',
  },
  {
    id: 'o10',
    kind: 'lab',
    name: 'Blood cultures ×2',
    priority: 'urgent',
    status: 'cancelled',
    orderedBy: 'Dr Reyes',
    note: 'Cancelled: duplicate order',
  },
]

export function OrderListDemo() {
  const [variant, setVariant] = useState<OrderListVariant>('default')
  const [dense, setDense] = useState(false)
  const [groupBy, setGroupBy] = useState<'kind' | 'status' | 'none'>('kind')
  const [selected, setSelected] = useState<Order | null>(null)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="List look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as OrderListVariant)
          }}
        >
          {variants.map((v) => (
            <ToggleGroupItem key={v.id} value={v.id}>
              {v.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Grouping"
          value={groupBy}
          onValueChange={(value) => {
            if (value) setGroupBy(value as 'kind' | 'status' | 'none')
          }}
        >
          {groupings.map((g) => (
            <ToggleGroupItem key={g.id} value={g.id}>
              {g.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Toggle size="sm" variant="outline" pressed={dense} onPressedChange={setDense}>
          Dense
        </Toggle>
        <span className="text-muted-foreground text-sm" aria-live="polite">
          {selected ? `Opened: ${selected.name}` : 'Select an order'}
        </span>
      </div>

      <OrderList
        orders={orders}
        timeZone="UTC"
        groupBy={groupBy}
        variant={variant}
        dense={dense}
        max={7}
        onSelect={setSelected}
        actions={
          <Button variant="outline" size="sm">
            New order
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        <OrderList orders={[]} variant={variant} dense={dense} title="Discharge orders" />
        <OrderList orders={[]} variant={variant} dense={dense} loading loadingRows={3} />
      </div>
    </div>
  )
}
