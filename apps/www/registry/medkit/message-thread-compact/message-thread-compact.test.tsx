import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { Message } from '@/lib/medkit'
import { MessageThreadCompact, messageThreadCompactVariants } from './message-thread-compact'

const variants = ['default', 'plain', 'muted'] as const

// Fictional conversation.
const messages: Message[] = [
  {
    id: 'm1',
    author: { name: 'Dr. Liwayway Magsaysay', role: 'Family medicine' },
    sentAt: '2026-12-13T09:15:00Z',
    body: 'Your results are back.\nNothing to worry about.',
  },
  {
    id: 'm2',
    author: { name: 'Maria Clara Santos' },
    sentAt: '2026-12-14T08:00:00Z',
    body: 'Thank you, doctor.',
    mine: true,
    status: 'read',
    attachments: [{ name: 'photo.jpg', href: '/files/photo.jpg', detail: 'JPEG, 120 KB' }],
  },
  {
    id: 'm0',
    author: { name: 'Maria Clara Santos' },
    sentAt: '2026-12-13T08:00:00Z',
    body: 'Are my results in?',
    mine: true,
    status: 'failed',
  },
]

describe('MessageThreadCompact', () => {
  it('is a labelled section with messages grouped by day in time order', () => {
    render(<MessageThreadCompact messages={messages} timeZone="UTC" />)
    const section = screen.getByRole('region', { name: 'Messages' })
    expect(section).toHaveAttribute('data-slot', 'message-thread-compact')
    expect(
      within(section)
        .getAllByRole('heading', { level: 3 })
        .map((h) => h.textContent),
    ).toEqual(['13 Dec 2026', '14 Dec 2026'])
    expect(
      within(section)
        .getAllByRole('article')
        .map((a) => a.getAttribute('aria-label')),
    ).toEqual(['You, 08:00', 'Dr. Liwayway Magsaysay, 09:15', 'You, 08:00'])
  })

  it('gives every message a header of author, role, time and status in words', () => {
    render(<MessageThreadCompact messages={messages} timeZone="UTC" />)
    const [failed, doctor, read] = screen.getAllByRole('article')
    const header = doctor.querySelector('header') as HTMLElement
    expect(within(header).getByText('Dr. Liwayway Magsaysay')).toBeInTheDocument()
    expect(within(header).getByText('Family medicine')).toBeInTheDocument()
    expect(within(header).getByText('09:15')).toHaveAttribute(
      'dateTime',
      '2026-12-13T09:15:00.000Z',
    )
    expect(within(failed).getByText('Not sent')).toHaveClass('text-destructive')
    expect(within(read).getByText('Read')).toBeInTheDocument()
    expect(within(read).getByText('You')).toBeInTheDocument()
    expect(read).toHaveAttribute('data-mine', 'true')
    expect(doctor).not.toHaveAttribute('data-mine')
  })

  it('stacks messages full width with the body under the header', () => {
    render(<MessageThreadCompact messages={messages} timeZone="UTC" />)
    const doctor = screen.getAllByRole('article')[1]
    expect(doctor).not.toHaveClass('self-end')
    expect(doctor).not.toHaveClass('max-w-[85%]')
    const body = within(doctor).getByText(/Nothing to worry about/)
    expect(body).toHaveClass('whitespace-pre-line')
    expect(doctor.querySelector('header')?.compareDocumentPosition(body)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    )
  })

  it('lists attachments as links with detail', () => {
    render(<MessageThreadCompact messages={messages} timeZone="UTC" />)
    const list = screen.getByRole('list', { name: 'Attachments' })
    expect(within(list).getByRole('link', { name: 'photo.jpg' })).toHaveAttribute(
      'href',
      '/files/photo.jpg',
    )
    expect(within(list).getByText('JPEG, 120 KB')).toBeInTheDocument()
    expect(screen.queryByRole('form')).not.toBeInTheDocument()
  })

  it('says when there are no messages', () => {
    render(<MessageThreadCompact messages={[]} emptyMessage="Nothing here" />)
    expect(screen.getByText('Nothing here')).toBeInTheDocument()
  })

  it('sends from the composer with Enter, breaks lines with Shift+Enter and clears', async () => {
    const user = userEvent.setup({ delay: null })
    const onSend = vi.fn().mockResolvedValue(undefined)
    render(<MessageThreadCompact messages={messages} onSend={onSend} />)
    const form = screen.getByRole('form', { name: 'Send' })
    const field = within(form).getByLabelText('Message')
    const button = within(form).getByRole('button', { name: 'Send' })
    expect(button).toBeDisabled()
    await user.type(field, 'First line{Shift>}{Enter}{/Shift}Second line')
    expect(field).toHaveValue('First line\nSecond line')
    await user.keyboard('{Enter}')
    expect(onSend).toHaveBeenCalledWith('First line\nSecond line')
    expect(field).toHaveValue('')
    expect(button).toBeDisabled()
  }, 15_000)

  it('shows busy while pending and reports a failure in words', async () => {
    const user = userEvent.setup({ delay: null })
    let reject: (reason?: unknown) => void = () => {}
    const onSend = vi.fn(
      () =>
        new Promise<void>((_, rej) => {
          reject = rej
        }),
    )
    render(<MessageThreadCompact messages={[]} onSend={onSend} />)
    const field = screen.getByLabelText('Message')
    await user.type(field, 'Hello')
    await user.click(screen.getByRole('button', { name: 'Send' }))
    expect(screen.getByRole('button', { name: 'Sending…' })).toHaveAttribute('aria-busy', 'true')
    reject(new Error('offline'))
    expect(await screen.findByRole('alert')).toHaveTextContent('Your message was not sent.')
    expect(field).toHaveValue('Hello')
  }, 15_000)

  it('takes a title, limits the height and forwards props', () => {
    render(
      <MessageThreadCompact
        messages={messages}
        title="Dr. Magsaysay"
        maxHeight={240}
        id="thread"
        className="my-thread"
      />,
    )
    const section = screen.getByRole('region', { name: 'Dr. Magsaysay' })
    expect(section).toHaveAttribute('id', 'thread')
    expect(section).toHaveClass('my-thread')
    expect(within(section).getByRole('log')).toHaveStyle({ maxHeight: '240px' })
  })

  it.each(variants)('%s variant shows the same content', (variant) => {
    render(<MessageThreadCompact messages={messages} timeZone="UTC" variant={variant} dense />)
    const section = screen.getByRole('region', { name: 'Messages' })
    expect(section).toHaveAttribute('data-variant', variant)
    expect(section).toHaveAttribute('data-dense', 'true')
    expect(within(section).getAllByRole('article')).toHaveLength(3)
    expect(within(section).getByText('Not sent')).toBeInTheDocument()
    expect(within(section).getByText('Family medicine')).toBeInTheDocument()
    expect(messageThreadCompactVariants({ variant })).toContain('flex')
  })
})
