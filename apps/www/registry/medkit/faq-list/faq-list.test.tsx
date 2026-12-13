import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { FaqEntry } from '@/lib/medkit'
import { FaqList, faqListVariants, filterFaq } from './faq-list'

// Fictional questions.
const entries: FaqEntry[] = [
  {
    id: 'book',
    question: 'How do I book an appointment?',
    answer: 'Call reception or use the online form. We confirm within one working day.',
    topic: 'Appointments',
  },
  {
    id: 'cancel',
    question: 'Can I cancel or reschedule?',
    answer: 'Yes, up to 24 hours before your visit.',
    topic: 'Appointments',
  },
  {
    id: 'parking',
    question: 'Is there parking?',
    answer: 'Yes, on Mabini Street with step-free access.',
  },
  {
    id: 'bill',
    question: 'How do I pay?',
    answer: 'Cash, cards and GCash are accepted; insurance is billed directly where possible.',
    topic: 'Billing',
  },
]

describe('FaqList', () => {
  it('renders a labelled section with topics and collapsed questions', () => {
    render(<FaqList entries={entries} />)
    const section = screen.getByRole('region', { name: 'Frequently asked questions' })
    expect(section).toHaveAttribute('data-slot', 'faq-list')
    expect(
      within(section).getByRole('heading', { level: 3, name: 'Appointments' }),
    ).toBeInTheDocument()
    expect(within(section).getByRole('heading', { level: 3, name: 'Billing' })).toBeInTheDocument()
    expect(within(section).getByRole('heading', { level: 3, name: 'General' })).toBeInTheDocument()
    const buttons = within(section).getAllByRole('button')
    expect(buttons.map((b) => b.textContent)).toEqual([
      'How do I book an appointment?',
      'Can I cancel or reschedule?',
      'How do I pay?',
      'Is there parking?',
    ])
    expect(buttons[0]).toHaveAttribute('aria-expanded', 'false')
    expect(within(section).getByRole('status')).toHaveTextContent('4 questions')
  })

  it('opens an answer on click and closes it again (single, collapsible)', async () => {
    const user = userEvent.setup()
    render(<FaqList entries={entries} />)
    const trigger = screen.getByRole('button', { name: 'How do I book an appointment?' })
    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/Call reception or use the online form/)).toBeVisible()
    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('works from the keyboard: Enter opens, arrow keys move between questions', async () => {
    const user = userEvent.setup()
    render(<FaqList entries={entries} grouped={false} />)
    await user.tab()
    const first = screen.getByRole('button', { name: 'How do I book an appointment?' })
    expect(first).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(first).toHaveAttribute('aria-expanded', 'true')
    await user.keyboard('{ArrowDown}')
    expect(screen.getByRole('button', { name: 'Can I cancel or reschedule?' })).toHaveFocus()
  })

  it('opens the entry named by defaultOpenId and marks items with their id for deep links', () => {
    render(<FaqList entries={entries} defaultOpenId="parking" />)
    const trigger = screen.getByRole('button', { name: 'Is there parking?' })
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(trigger.closest('[data-slot=accordion-item]')).toHaveAttribute('id', 'parking')
  })

  it('reports the open entry when controlled', async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(<FaqList entries={entries} openId="bill" onOpenChange={onOpenChange} />)
    expect(screen.getByRole('button', { name: 'How do I pay?' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    await user.click(screen.getByRole('button', { name: 'How do I pay?' }))
    expect(onOpenChange).toHaveBeenCalledWith(undefined)
    await user.click(screen.getByRole('button', { name: 'Is there parking?' }))
    expect(onOpenChange).toHaveBeenCalledWith('parking')
  })

  it('lets several answers stay open with type multiple', async () => {
    const user = userEvent.setup()
    render(<FaqList entries={entries} type="multiple" grouped={false} />)
    await user.click(screen.getByRole('button', { name: 'How do I book an appointment?' }))
    await user.click(screen.getByRole('button', { name: 'Is there parking?' }))
    expect(screen.getByRole('button', { name: 'How do I book an appointment?' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(screen.getByRole('button', { name: 'Is there parking?' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('filters questions and answers from the search box', async () => {
    const user = userEvent.setup()
    render(<FaqList entries={entries} searchable />)
    await user.type(screen.getByLabelText('Search questions'), 'gcash')
    expect(screen.getByRole('status')).toHaveTextContent('1 question')
    expect(screen.getByRole('button', { name: 'How do I pay?' })).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { level: 3, name: 'Appointments' }),
    ).not.toBeInTheDocument()
    await user.clear(screen.getByLabelText('Search questions'))
    await user.type(screen.getByLabelText('Search questions'), 'zzz')
    expect(screen.getByRole('status')).toHaveTextContent('No questions match')
    expect(filterFaq(entries, 'Street parking').map((e) => e.id)).toEqual(['parking'])
  })

  it('says when there are no questions and exposes variants and density', () => {
    const { rerender } = render(<FaqList entries={[]} />)
    expect(screen.getByRole('status')).toHaveTextContent('No questions yet')
    rerender(<FaqList entries={entries} variant="card" dense className="extra" id="faq" />)
    const section = screen.getByRole('region', { name: 'Frequently asked questions' })
    expect(section).toHaveAttribute('data-variant', 'card')
    expect(section).toHaveAttribute('data-dense', 'true')
    expect(section).toHaveClass('extra')
    expect(section).toHaveAttribute('id', 'faq')
    expect(faqListVariants({ variant: 'plain' })).toContain('border-0')
  })
})
