import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Order } from '@/lib/medkit'
import {
  OrderListTable,
  orderListTableVariants,
  orderTableColumnLabel,
  orderTableColumns,
} from './order-list-table'

const variants = ['default', 'plain', 'striped'] as const

// Fictional orders.
const orders: Order[] = [
  {
    id: 'o1',
    kind: 'lab',
    name: 'CBC with differential',
    status: 'active',
    orderedAt: '2026-12-12T08:30:00Z',
    orderedBy: 'Dr Reyes',
    dueAt: '2026-12-13T06:00:00Z',
  },
  {
    id: 'o2',
    kind: 'imaging',
    name: 'Chest X-ray PA',
    priority: 'stat',
    status: 'active',
    detail: 'Query pneumonia',
  },
  {
    id: 'o3',
    kind: 'medication',
    name: 'Ceftriaxone 1 g IV',
    detail: 'Every 24 hours',
    priority: 'urgent',
    note: 'First dose before transfer',
  },
  { id: 'o4', kind: 'medication', name: 'Enoxaparin 40 mg SC', status: 'held' },
  { id: 'o5', kind: 'diet', name: 'Diabetic diet', status: 'cancelled' },
]

function root() {
  return screen.getByRole('table').closest('[data-slot="order-list-table"]')!
}

function names() {
  return Array.from(root().querySelectorAll('[data-slot="order-name"]')).map((el) => el.textContent)
}

function groupHeadings() {
  return screen
    .getAllByRole('columnheader')
    .filter((th) => th.getAttribute('scope') === 'colgroup')
    .map((th) => th.textContent)
}

function cells(name: string) {
  const row = screen.getByText(name).closest('tr')!
  return within(row).getAllByRole('cell')
}

describe('OrderListTable', () => {
  it('renders the six column headers in order', () => {
    render(<OrderListTable orders={orders} />)
    expect(
      screen
        .getAllByRole('columnheader')
        .filter((th) => th.getAttribute('scope') !== 'colgroup')
        .map((th) => th.textContent),
    ).toEqual(orderTableColumns.map((c) => orderTableColumnLabel[c]))
  })

  it('groups by status by default with counts, STAT first in a group', () => {
    render(<OrderListTable orders={orders} />)
    expect(groupHeadings()).toEqual(['Active (2)', 'Pending (1)', 'Held (1)', 'Cancelled (1)'])
    expect(names()).toEqual([
      'Chest X-ray PA',
      'CBC with differential',
      'Ceftriaxone 1 g IV',
      'Enoxaparin 40 mg SC',
      'Diabetic diet',
    ])
  })

  it('groups by kind, or not at all', () => {
    const { rerender } = render(<OrderListTable orders={orders} groupBy="kind" />)
    expect(groupHeadings()).toEqual(['Medication (2)', 'Lab (1)', 'Imaging (1)', 'Diet (1)'])
    rerender(<OrderListTable orders={orders} groupBy="none" />)
    expect(groupHeadings()).toEqual([])
    expect(names()[0]).toBe('CBC with differential')
  })

  it('shows kind, priority, status, ordered and due in words', () => {
    render(<OrderListTable orders={orders} timeZone="UTC" />)
    const [order, kind, priority, status, ordered, due] = cells('CBC with differential')
    expect(order).toHaveTextContent('CBC with differential')
    expect(kind).toHaveTextContent('Lab')
    expect(priority).toHaveTextContent('Routine')
    expect(status).toHaveTextContent('Active')
    expect(ordered).toHaveTextContent('12 Dec 2026, 08:30')
    expect(ordered).toHaveTextContent('Dr Reyes')
    expect(due).toHaveTextContent('13 Dec 2026, 06:00')
    expect(cells('Chest X-ray PA')[2]).toHaveTextContent('STAT')
    expect(cells('Ceftriaxone 1 g IV')[2]).toHaveTextContent('Urgent')
    expect(cells('Enoxaparin 40 mg SC')[3]).toHaveTextContent('Held')
  })

  it('names missing values and strikes cancelled orders', () => {
    render(<OrderListTable orders={orders} />)
    expect(within(cells('Chest X-ray PA')[4]!).getByLabelText('Not recorded')).toBeInTheDocument()
    expect(within(cells('Chest X-ray PA')[5]!).getByLabelText('No due time')).toBeInTheDocument()
    expect(screen.getByText('Diabetic diet')).toHaveClass('line-through')
  })

  it('shows detail and note unless dense', () => {
    const { rerender } = render(<OrderListTable orders={orders} />)
    expect(screen.getByText('Query pneumonia')).toBeInTheDocument()
    expect(screen.getByText('First dose before transfer')).toBeInTheDocument()
    rerender(<OrderListTable orders={orders} dense />)
    expect(screen.queryByText('Query pneumonia')).not.toBeInTheDocument()
    expect(screen.queryByText('First dose before transfer')).not.toBeInTheDocument()
    expect(root()).toHaveAttribute('data-dense', 'true')
  })

  it('shows the empty message and loading rows', () => {
    const { rerender } = render(<OrderListTable orders={[]} />)
    expect(screen.getByText('No orders')).toBeInTheDocument()
    rerender(<OrderListTable orders={orders} loading loadingRows={2} />)
    expect(root()).toHaveAttribute('aria-busy', 'true')
    expect(root().querySelectorAll('[data-slot="order-skeleton"]')).toHaveLength(2)
    expect(screen.queryByText('Diabetic diet')).not.toBeInTheDocument()
  })

  it('selects rows by click and keyboard, and keeps action clicks separate', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onAction = vi.fn()
    render(
      <OrderListTable
        orders={orders}
        selectedId="o4"
        onSelect={onSelect}
        renderActions={(order) => (
          <button type="button" onClick={() => onAction(order.id)}>
            Verify {order.name}
          </button>
        )}
      />,
    )
    expect(screen.getByText('Enoxaparin 40 mg SC').closest('tr')).toHaveAttribute(
      'aria-selected',
      'true',
    )
    await user.click(screen.getByText('Chest X-ray PA'))
    expect(onSelect).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'o2' }))
    screen.getByText('Diabetic diet').closest('tr')!.focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'o5' }))
    await user.click(screen.getByRole('button', { name: 'Verify Ceftriaxone 1 g IV' }))
    expect(onAction).toHaveBeenCalledWith('o3')
    expect(onSelect).toHaveBeenCalledTimes(2)
  })

  it('forwards props and merges className', () => {
    render(<OrderListTable orders={orders} className="mt-4" aria-label="Orders" />)
    expect(root()).toHaveClass('mt-4')
    expect(root()).toHaveAttribute('aria-label', 'Orders')
  })

  it.each(variants)('the %s look shows the same content', (variant) => {
    render(<OrderListTable orders={orders} variant={variant} />)
    expect(root()).toHaveAttribute('data-variant', variant)
    expect(groupHeadings()).toEqual(['Active (2)', 'Pending (1)', 'Held (1)', 'Cancelled (1)'])
    expect(cells('Chest X-ray PA')[2]).toHaveTextContent('STAT')
    expect(cells('Enoxaparin 40 mg SC')[3]).toHaveTextContent('Held')
    expect(orderListTableVariants({ variant })).toContain('@container/order-table')
  })
})
