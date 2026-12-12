import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Order } from '@/lib/medkit'
import { OrderItem, OrderList, orderListVariants, summarizeOrdersLine } from './order-list'

const variants = ['default', 'plain', 'outline'] as const

// Fictional chart.
const orders: Order[] = [
  {
    id: 'o1',
    kind: 'lab',
    name: 'CBC with differential',
    detail: 'Venous, once',
    orderedBy: 'Dr Reyes',
    orderedAt: '2026-12-12T08:30:00Z',
  },
  {
    id: 'o2',
    kind: 'medication',
    name: 'Insulin glargine 12 units',
    detail: 'Subcut at bedtime',
    priority: 'stat',
    status: 'active',
    orderedBy: 'Dr Reyes',
  },
  {
    id: 'o3',
    kind: 'lab',
    name: 'Troponin',
    priority: 'urgent',
    status: 'active',
    dueAt: '2026-12-12T10:00:00Z',
  },
  {
    id: 'o4',
    kind: 'imaging',
    name: 'Chest X-ray PA',
    status: 'completed',
    note: 'Reported 09:40',
  },
  {
    id: 'o5',
    kind: 'medication',
    name: 'Warfarin 3 mg',
    status: 'held',
    note: 'Held before procedure',
  },
  { id: 'o6', kind: 'diet', name: 'Nil by mouth from midnight', status: 'cancelled' },
]

describe('OrderList', () => {
  it('is a region named by the title with orders grouped by kind, STAT first', () => {
    render(<OrderList orders={orders} timeZone="UTC" />)
    const region = screen.getByRole('region', { name: 'Orders' })
    expect(region).toHaveAttribute('data-slot', 'order-list')
    expect(screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual([
      'Medication',
      'Lab',
      'Imaging',
      'Diet',
    ])
    const labs = within(screen.getByRole('list', { name: 'Lab' })).getAllByRole('listitem')
    expect(labs.map((li) => li.textContent)).toEqual([
      expect.stringContaining('Troponin'),
      expect.stringContaining('CBC with differential'),
    ])
    expect(screen.getByText('CBC with differential').closest('li')).not.toHaveTextContent('Lab')
  })

  it('shows priority and status as words, detail, ordered and due lines, and notes', () => {
    render(<OrderList orders={orders} timeZone="UTC" />)
    const insulin = screen.getByText('Insulin glargine 12 units').closest('li')!
    expect(within(insulin).getByText('STAT')).toHaveClass('text-medkit-critical')
    expect(within(insulin).getByText('Active')).toHaveClass('text-medkit-normal')
    expect(insulin).toHaveTextContent('Subcut at bedtime')
    expect(insulin).toHaveTextContent('by Dr Reyes')
    expect(insulin).toHaveAttribute('data-priority', 'stat')
    expect(insulin).toHaveAttribute('data-status', 'active')
    const troponin = screen.getByText('Troponin').closest('li')!
    expect(within(troponin).getByText('Urgent')).toHaveClass('text-medkit-abnormal')
    expect(troponin).toHaveTextContent('Due 12 Dec 2026, 10:00')
    const cbc = screen.getByText('CBC with differential').closest('li')!
    expect(cbc).toHaveTextContent('Ordered 12 Dec 2026, 08:30 by Dr Reyes')
    expect(within(cbc).getByText('Pending')).toBeInTheDocument()
    expect(within(cbc).queryByText('Routine')).not.toBeInTheDocument()
    const warfarin = screen.getByText('Warfarin 3 mg').closest('li')!
    expect(within(warfarin).getByText('Held')).toHaveClass('text-medkit-abnormal')
    expect(warfarin).toHaveTextContent('Held before procedure')
    expect(screen.getByText('Chest X-ray PA').closest('li')).toHaveTextContent('Completed')
    expect(screen.getByText('Nil by mouth from midnight').closest('li')).toHaveTextContent(
      'Cancelled',
    )
  })

  it('summarises the counts in the header', () => {
    render(<OrderList orders={orders} />)
    expect(screen.getByText('2 active · 1 pending · 1 held · 1 STAT')).toBeInTheDocument()
    expect(summarizeOrdersLine([orders[3]!])).toBe('No current orders')
    expect(summarizeOrdersLine([])).toBe('')
  })

  it('groups by status with the kind word on each row, or keeps the input order', () => {
    const { rerender } = render(<OrderList orders={orders} groupBy="status" />)
    expect(screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual([
      'Active',
      'Pending',
      'Held',
      'Completed',
      'Cancelled',
    ])
    expect(screen.getByText('CBC with differential').closest('li')).toHaveTextContent('Lab')
    rerender(<OrderList orders={orders} groupBy="none" />)
    expect(screen.queryByRole('heading', { level: 4 })).not.toBeInTheDocument()
    const list = screen.getByRole('list', { name: 'Orders' })
    expect(
      within(list)
        .getAllByRole('listitem')
        .map((li) => li.getAttribute('data-kind')),
    ).toEqual(['lab', 'medication', 'lab', 'imaging', 'medication', 'diet'])
  })

  it('keeps name, detail and words in dense mode and drops the ordered line and notes', () => {
    render(<OrderList orders={orders} timeZone="UTC" dense />)
    expect(screen.getByRole('region', { name: 'Orders' })).toHaveAttribute('data-dense', 'true')
    const insulin = screen.getByText('Insulin glargine 12 units').closest('li')!
    expect(insulin).toHaveTextContent('Subcut at bedtime')
    expect(insulin).toHaveTextContent('STAT')
    expect(insulin).toHaveTextContent('Active')
    expect(insulin).not.toHaveTextContent('Dr Reyes')
    expect(screen.getByText('Warfarin 3 mg').closest('li')).not.toHaveTextContent(
      'before procedure',
    )
  })

  it('renders the same groups and rows in every variant and reports the look', () => {
    for (const variant of variants) {
      const { unmount } = render(<OrderList orders={orders} variant={variant} />)
      const region = screen.getByRole('region', { name: 'Orders' })
      expect(region).toHaveAttribute('data-variant', variant)
      expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(4)
      expect(within(region).getAllByRole('listitem')).toHaveLength(6)
      unmount()
    }
  })

  it('caps the rows across groups with a Show more control', async () => {
    const user = userEvent.setup()
    render(<OrderList orders={orders} max={3} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(screen.queryByRole('list', { name: 'Diet' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Show 3 more' }))
    expect(screen.getAllByRole('listitem')).toHaveLength(6)
    expect(screen.getByRole('button', { name: 'Show less' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('makes rows buttons that report the order by click and keyboard', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<OrderList orders={orders} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: /Troponin/ }))
    expect(onSelect).toHaveBeenLastCalledWith(orders[2])
    screen.getByRole('button', { name: /Chest X-ray/ }).focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(orders[3])
  })

  it('shows placeholder rows while loading and says so when there are no orders', () => {
    const { rerender } = render(<OrderList orders={orders} loading loadingRows={2} />)
    const region = screen.getByRole('region', { name: 'Orders' })
    expect(region).toHaveAttribute('aria-busy', 'true')
    expect(region.querySelectorAll('[data-slot="order-skeleton"]')).toHaveLength(2)
    expect(screen.queryByText('Troponin')).not.toBeInTheDocument()
    rerender(<OrderList orders={[]} />)
    expect(screen.getByText('No orders')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('takes a title and actions, merges className and forwards props', () => {
    render(
      <OrderList
        orders={orders}
        title="Active orders"
        actions={<button type="button">New order</button>}
        className="mt-4"
        id="orders"
      />,
    )
    const region = screen.getByRole('region', { name: 'Active orders' })
    expect(region).toHaveClass('mt-4')
    expect(region).toHaveAttribute('id', 'orders')
    expect(screen.getByRole('button', { name: 'New order' })).toBeInTheDocument()
  })

  it('exports the variant classes', () => {
    expect(orderListVariants({ variant: 'plain' })).toContain('ring-0')
  })
})

describe('OrderItem', () => {
  it('renders an order with only a kind and a name as pending, routine', () => {
    render(
      <ul>
        <OrderItem order={{ kind: 'consult', name: 'Dietitian review' }} />
      </ul>,
    )
    const row = screen.getByRole('listitem')
    expect(row).toHaveTextContent('Dietitian review')
    expect(row).toHaveTextContent('Consult')
    expect(row).toHaveTextContent('Pending')
    expect(row).toHaveAttribute('data-priority', 'routine')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
