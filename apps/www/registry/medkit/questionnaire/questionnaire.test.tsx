import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { Questionnaire as QuestionnaireRecord } from '@/lib/medkit'
import {
  QuestionnaireForm,
  questionnaireMaxScore,
  questionnaireVariants,
  unansweredQuestions,
} from './questionnaire'

// Fictional check-in, not a validated instrument.
const checkIn: QuestionnaireRecord = {
  id: 'mood-check-in',
  title: 'Mood check-in',
  instructions: 'Over the last week, how often did you notice the following?',
  source: 'Illustrative demo questions',
  options: [
    { value: 0, label: 'Not at all' },
    { value: 1, label: 'Some days' },
    { value: 2, label: 'Most days' },
    { value: 3, label: 'Every day' },
  ],
  questions: [
    { id: 'q1', text: 'Trouble falling asleep' },
    { id: 'q2', text: 'Little energy' },
    { id: 'q3', text: 'Anything else you want to tell us about', required: false },
  ],
  bands: [
    { min: 0, max: 2, label: 'Low' },
    { min: 3, max: 6, label: 'Moderate' },
  ],
}

const question = (name: RegExp) => screen.getByRole('group', { name })

describe('QuestionnaireForm', () => {
  it('is a form labelled by its title with a numbered radio group per question and the source', () => {
    render(<QuestionnaireForm questionnaire={checkIn} onSubmit={() => {}} />)
    const form = screen.getByRole('form', { name: 'Mood check-in' })
    expect(form).toHaveAttribute('data-slot', 'questionnaire')
    expect(form).toHaveAttribute('data-variant', 'default')
    expect(within(form).getByText('Source: Illustrative demo questions')).toBeInTheDocument()
    expect(within(form).getByText(checkIn.instructions!)).toBeInTheDocument()
    expect(question(/1\. Trouble falling asleep/)).toBeInTheDocument()
    expect(question(/3\. Anything else/)).toHaveTextContent('(Optional)')
    expect(within(question(/1\./)).getAllByRole('radio')).toHaveLength(4)
    expect(within(question(/1\./)).getByRole('radio', { name: 'Every day' })).toBeInTheDocument()
    expect(within(form).getByText('Score so far: 0 of 9 (0 of 3 answered)')).toBeInTheDocument()
    expect(within(form).getByRole('button', { name: 'Submit answers' })).toBeEnabled()
  })

  it('updates the running score as answers are chosen', async () => {
    const user = userEvent.setup({ delay: null })
    render(<QuestionnaireForm questionnaire={checkIn} onSubmit={() => {}} />)
    await user.click(within(question(/1\./)).getByRole('radio', { name: 'Most days' }))
    expect(screen.getByText('Score so far: 2 of 9 (1 of 3 answered)')).toBeInTheDocument()
    await user.click(within(question(/2\./)).getByRole('radio', { name: 'Every day' }))
    expect(screen.getByText('Score so far: 5 of 9 (2 of 3 answered)')).toBeInTheDocument()
  })

  it('marks unanswered required questions on submit, focuses the first and clears on answer', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    render(<QuestionnaireForm questionnaire={checkIn} onSubmit={onSubmit} initial={{ q2: 1 }} />)
    await user.click(screen.getByRole('button', { name: 'Submit answers' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getAllByRole('alert').map((el) => el.textContent)).toEqual(['Choose one answer.'])
    expect(within(question(/1\./)).getByRole('radio', { name: 'Not at all' })).toHaveFocus()
    expect(within(question(/1\./)).getByRole('radiogroup')).toHaveAttribute('aria-invalid', 'true')
    await user.click(within(question(/1\./)).getByRole('radio', { name: 'Some days' }))
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('submits the answers with the score and band, then shows them in words', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn(() => Promise.resolve())
    render(
      <QuestionnaireForm
        questionnaire={checkIn}
        onSubmit={onSubmit}
        now={new Date('2026-12-14T09:00:00Z')}
      />,
    )
    await user.click(within(question(/1\./)).getByRole('radio', { name: 'Most days' }))
    await user.click(within(question(/2\./)).getByRole('radio', { name: 'Some days' }))
    await user.click(screen.getByRole('button', { name: 'Submit answers' }))
    expect(onSubmit).toHaveBeenCalledWith({
      questionnaireId: 'mood-check-in',
      answers: { q1: 2, q2: 1 },
      score: 3,
      band: 'Moderate',
      answeredAt: '2026-12-14T09:00:00.000Z',
    })
    const status = await screen.findByRole('status', { name: 'Mood check-in' })
    expect(status).toHaveTextContent('Thank you. Your answers were received.')
    expect(status).toHaveTextContent('Score 3: Moderate (band from the application)')
    await user.click(within(status).getByRole('button', { name: 'Start again' }))
    expect(screen.getByRole('form', { name: 'Mood check-in' })).toBeInTheDocument()
    expect(screen.getByText('Score so far: 0 of 9 (0 of 3 answered)')).toBeInTheDocument()
  })

  it('hides the score when asked and reports a failed send', async () => {
    const user = userEvent.setup({ delay: null })
    render(
      <QuestionnaireForm
        questionnaire={checkIn}
        onSubmit={() => Promise.reject(new Error('no'))}
        showScore={false}
        initial={{ q1: 0, q2: 0 }}
      />,
    )
    expect(screen.queryByText(/Score so far/)).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Submit answers' }))
    await waitFor(() =>
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Something went wrong. Please try again.',
      ),
    )
    expect(screen.getByRole('form', { name: 'Mood check-in' })).toHaveAttribute(
      'data-status',
      'error',
    )
  })

  it('exposes the variants, the max score and the unanswered helper', () => {
    expect(questionnaireVariants({ variant: 'plain', dense: true })).not.toContain('border')
    expect(questionnaireVariants({ variant: 'outline' })).toContain('border')
    expect(questionnaireMaxScore(checkIn)).toBe(9)
    expect(unansweredQuestions(checkIn, { q1: 1 })).toEqual(['q2'])
    const { container } = render(
      <QuestionnaireForm questionnaire={checkIn} onSubmit={() => {}} variant="outline" dense />,
    )
    const form = container.querySelector('form')
    expect(form).toHaveAttribute('data-variant', 'outline')
    expect(form).toHaveAttribute('data-dense', 'true')
  })
})
