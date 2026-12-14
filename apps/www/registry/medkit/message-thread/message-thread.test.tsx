import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { Message } from '@/lib/medkit'
import { MessageThread, messageThreadVariants } from './message-thread'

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

describe('MessageThread', () => {
  it('is a labelled section with messages grouped by day in time order', () => {
    render(<MessageThread messages={messages} timeZone="UTC" />)
    const section = screen.getByRole('region', { name: 'Messages' })
    expect(section).toHaveAttribute('data-slot', 'message-thread')
    expect(
      within(section)
        .getAllByRole('heading', { level: 3 })
        .map((h) => h.textContent),
    ).toEqual(['13 Dec 2026', '14 Dec 2026'])
    const articles = within(section).getAllByRole('article')
    expect(articles.map((a) => a.getAttribute('aria-label'))).toEqual([
      'You, 08:00',
      'Dr. Liwayway Magsaysay, 09:15',
      'You, 08:00',
    ])
    expect(within(articles[1]).getByText('Family medicine')).toBeInTheDocument()
    expect(within(articles[1]).getByText(/Nothing to worry about/)).toHaveClass(
      'whitespace-pre-line',
    )
    expect(within(articles[0]).getByText('Not sent')).toBeInTheDocument()
    expect(within(articles[2]).getByText('Read')).toBeInTheDocument()
    expect(articles[2]).toHaveAttribute('data-mine', 'true')
    expect(articles[1]).not.toHaveAttribute('data-mine')
    const attachments = within(articles[2]).getByRole('list', { name: 'Attachments' })
    expect(within(attachments).getByRole('link', { name: 'photo.jpg' })).toHaveAttribute(
      'href',
      '/files/photo.jpg',
    )
    expect(within(attachments).getByText('JPEG, 120 KB')).toBeInTheDocument()
    expect(screen.queryByRole('form')).not.toBeInTheDocument()
  })

  it('says when there are no messages', () => {
    render(<MessageThread messages={[]} />)
    expect(screen.getByText('No messages yet')).toBeInTheDocument()
  })

  it('sends from the composer with Enter, breaks lines with Shift+Enter and clears', async () => {
    const user = userEvent.setup({ delay: null })
    const onSend = vi.fn().mockResolvedValue(undefined)
    render(<MessageThread messages={messages} onSend={onSend} />)
    const form = screen.getByRole('form', { name: 'Send' })
    const field = within(form).getByLabelText('Message')
    const button = within(form).getByRole('button', { name: 'Send' })
    expect(button).toBeDisabled()
    await user.type(field, 'First line{Shift>}{Enter}{/Shift}Second line')
    expect(field).toHaveValue('First line\nSecond line')
    expect(button).toBeEnabled()
    await user.keyboard('{Enter}')
    expect(onSend).toHaveBeenCalledWith('First line\nSecond line')
    // The composer clears once the send promise settles.
    await waitFor(() => expect(field).toHaveValue(''))
    expect(button).toBeDisabled()
  }, 15000)

  it('sends with the button, shows busy while pending and reports a failure', async () => {
    const user = userEvent.setup({ delay: null })
    let reject: (reason?: unknown) => void = () => {}
    const onSend = vi.fn(
      () =>
        new Promise<void>((_, rej) => {
          reject = rej
        }),
    )
    render(<MessageThread messages={[]} onSend={onSend} />)
    const field = screen.getByLabelText('Message')
    await user.type(field, 'Hello')
    await user.click(screen.getByRole('button', { name: 'Send' }))
    expect(onSend).toHaveBeenCalledWith('Hello')
    expect(screen.getByRole('button', { name: 'Sending…' })).toHaveAttribute('aria-busy', 'true')
    expect(field).toBeDisabled()
    reject(new Error('offline'))
    expect(await screen.findByRole('alert')).toHaveTextContent('Your message was not sent.')
    expect(field).toHaveValue('Hello')
    expect(screen.getByRole('button', { name: 'Send' })).toBeEnabled()
  })

  it('exposes variants and density on the root and limits the height', () => {
    const { rerender } = render(
      <MessageThread messages={messages} variant="outline" dense maxHeight={240} />,
    )
    const section = screen.getByRole('region', { name: 'Messages' })
    expect(section).toHaveAttribute('data-variant', 'outline')
    expect(section).toHaveAttribute('data-dense', 'true')
    expect(within(section).getByRole('log', { name: 'Messages' })).toHaveStyle({
      maxHeight: '240px',
    })
    rerender(<MessageThread messages={messages} variant="plain" />)
    expect(screen.getByRole('region', { name: 'Messages' })).toHaveAttribute(
      'data-variant',
      'plain',
    )
    expect(messageThreadVariants({ variant: 'default' })).toContain('bg-card')
    expect(messageThreadVariants({ variant: 'plain' })).not.toContain('border')
  })
})
