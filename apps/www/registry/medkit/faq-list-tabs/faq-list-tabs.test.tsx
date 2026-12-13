import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { FaqEntry } from '@/lib/medkit'
import { FaqListTabs, faqListTabsVariants, type FaqListTabsVariant } from './faq-list-tabs'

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

function questions() {
  return screen
    .queryAllByRole('button')
    .filter((button) => button.hasAttribute('aria-expanded'))
    .map((button) => button.textContent)
}

afterEach(() => {
  window.history.replaceState(null, '', '/')
})

describe('FaqListTabs', () => {
  it('shows the topics as tabs with counts and the first topic’s questions', () => {
    render(<FaqListTabs entries={entries} />)
    const section = screen.getByRole('region', { name: 'Frequently asked questions' })
    expect(section).toHaveAttribute('data-slot', 'faq-list-tabs')
    const list = within(section).getByRole('tablist', { name: 'Topics' })
    expect(
      within(list)
        .getAllByRole('tab')
        .map((tab) => tab.textContent),
    ).toEqual(['Appointments2, 2 questions', 'Billing1, 1 question', 'General1, 1 question'])
    expect(screen.getByRole('tab', { name: /Appointments/ })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(questions()).toEqual(['How do I book an appointment?', 'Can I cancel or reschedule?'])
    expect(screen.getByRole('tabpanel')).toHaveAccessibleName(/Appointments/)
    expect(within(section).getByRole('status')).toHaveTextContent('4 questions')
  })

  it('switches topic from the tabs and opens an answer in the accordion', async () => {
    const user = userEvent.setup()
    render(<FaqListTabs entries={entries} />)
    await user.click(screen.getByRole('tab', { name: /Billing/ }))
    expect(questions()).toEqual(['How do I pay?'])
    const trigger = screen.getByRole('button', { name: 'How do I pay?' })
    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/GCash are accepted/)).toBeVisible()
    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('works from the keyboard: arrows move between tabs, Tab reaches the questions', async () => {
    const user = userEvent.setup()
    render(<FaqListTabs entries={entries} />)
    await user.tab()
    expect(screen.getByRole('tab', { name: /Appointments/ })).toHaveFocus()
    await user.keyboard('{ArrowRight}')
    const billing = screen.getByRole('tab', { name: /Billing/ })
    expect(billing).toHaveFocus()
    expect(billing).toHaveAttribute('aria-selected', 'true')
    await user.tab()
    await user.tab()
    const pay = screen.getByRole('button', { name: 'How do I pay?' })
    expect(pay).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(pay).toHaveAttribute('aria-expanded', 'true')
  })

  it('opens defaultOpenId in its own topic and marks items with their id', () => {
    render(<FaqListTabs entries={entries} defaultOpenId="parking" />)
    expect(screen.getByRole('tab', { name: /General/ })).toHaveAttribute('aria-selected', 'true')
    const trigger = screen.getByRole('button', { name: 'Is there parking?' })
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(trigger.closest('[data-slot=accordion-item]')).toHaveAttribute('id', 'parking')
  })

  it('opens the entry named by #id in the address, on load and on hash change', () => {
    window.history.replaceState(null, '', '/#bill')
    const { unmount } = render(<FaqListTabs entries={entries} defaultOpenId="book" />)
    expect(screen.getByRole('tab', { name: /Billing/ })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('button', { name: 'How do I pay?' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    unmount()

    window.history.replaceState(null, '', '/')
    render(<FaqListTabs entries={entries} />)
    act(() => {
      window.history.replaceState(null, '', '/#cancel')
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })
    expect(screen.getByRole('tab', { name: /Appointments/ })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(screen.getByRole('button', { name: 'Can I cancel or reschedule?' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('reports the open entry when controlled', async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(<FaqListTabs entries={entries} openId="bill" onOpenChange={onOpenChange} />)
    const pay = screen.getByRole('button', { name: 'How do I pay?' })
    expect(pay).toHaveAttribute('aria-expanded', 'true')
    await user.click(pay)
    expect(onOpenChange).toHaveBeenCalledWith(undefined)
    await user.click(screen.getByRole('tab', { name: /General/ }))
    await user.click(screen.getByRole('button', { name: 'Is there parking?' }))
    expect(onOpenChange).toHaveBeenCalledWith('parking')
  })

  it('lets several answers stay open with type multiple', async () => {
    const user = userEvent.setup()
    render(<FaqListTabs entries={entries} type="multiple" />)
    await user.click(screen.getByRole('button', { name: 'How do I book an appointment?' }))
    await user.click(screen.getByRole('button', { name: 'Can I cancel or reschedule?' }))
    for (const name of ['How do I book an appointment?', 'Can I cancel or reschedule?']) {
      expect(screen.getByRole('button', { name })).toHaveAttribute('aria-expanded', 'true')
    }
  })

  it('searches every topic, hides topics without matches and moves to one that has them', async () => {
    const user = userEvent.setup()
    render(<FaqListTabs entries={entries} searchable />)
    await user.type(screen.getByLabelText('Search questions'), 'yes')
    expect(screen.getByRole('status')).toHaveTextContent('2 questions')
    expect(screen.getAllByRole('tab').map((tab) => tab.textContent)).toEqual([
      'Appointments1, 1 question',
      'General1, 1 question',
    ])
    await user.clear(screen.getByLabelText('Search questions'))
    await user.type(screen.getByLabelText('Search questions'), 'gcash')
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument()
    expect(questions()).toEqual(['How do I pay?'])
    await user.clear(screen.getByLabelText('Search questions'))
    await user.type(screen.getByLabelText('Search questions'), 'zzz')
    expect(screen.getByRole('status')).toHaveTextContent('No questions match')
    expect(questions()).toEqual([])
  })

  it('shows one plain accordion without topics, and says when there are no questions', () => {
    const { rerender } = render(<FaqListTabs entries={entries} grouped={false} />)
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument()
    expect(questions()).toHaveLength(4)
    rerender(<FaqListTabs entries={[]} />)
    expect(screen.getByRole('status')).toHaveTextContent('No questions yet')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('lays the topics out as a side list with orientation vertical, moved with up and down', async () => {
    const user = userEvent.setup()
    render(<FaqListTabs entries={entries} orientation="vertical" />)
    const list = screen.getByRole('tablist', { name: 'Topics' })
    expect(list).toHaveAttribute('aria-orientation', 'vertical')
    expect(list).toHaveClass('@2xl/faq:w-56')
    expect(screen.getByRole('region', { name: 'Frequently asked questions' })).toHaveAttribute(
      'data-orientation',
      'vertical',
    )
    await user.tab()
    expect(screen.getByRole('tab', { name: /Appointments/ })).toHaveFocus()
    await user.keyboard('{ArrowDown}')
    expect(screen.getByRole('tab', { name: /Billing/ })).toHaveAttribute('aria-selected', 'true')
    expect(questions()).toEqual(['How do I pay?'])
    await user.keyboard('{ArrowUp}{ArrowUp}')
    expect(screen.getByRole('tab', { name: /General/ })).toHaveFocus()
  })

  it('uses the heading level and forwards props', () => {
    render(
      <FaqListTabs
        entries={entries}
        headingLevel={3}
        title="Visiting us"
        className="extra"
        id="faq"
      />,
    )
    const section = screen.getByRole('region', { name: 'Visiting us' })
    expect(screen.getByRole('heading', { level: 3, name: 'Visiting us' })).toBeInTheDocument()
    expect(section).toHaveClass('extra', '@container/faq')
    expect(section).toHaveAttribute('id', 'faq')
  })

  it.each<FaqListTabsVariant>(['default', 'plain', 'card'])(
    'renders the same content in the %s look, dense or not',
    (variant) => {
      for (const dense of [false, true]) {
        const { unmount } = render(
          <FaqListTabs entries={entries} variant={variant} dense={dense} />,
        )
        const section = screen.getByRole('region', { name: 'Frequently asked questions' })
        expect(section).toHaveAttribute('data-variant', variant)
        if (dense) expect(section).toHaveAttribute('data-dense', 'true')
        else expect(section).not.toHaveAttribute('data-dense')
        expect(screen.getAllByRole('tab')).toHaveLength(3)
        expect(questions()).toEqual([
          'How do I book an appointment?',
          'Can I cancel or reschedule?',
        ])
        unmount()
      }
      expect(faqListTabsVariants({ variant, dense: true })).toContain('gap-3')
    },
  )
})
