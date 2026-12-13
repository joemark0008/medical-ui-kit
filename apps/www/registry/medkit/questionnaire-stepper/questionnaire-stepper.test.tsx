import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { Questionnaire as QuestionnaireRecord } from '@/lib/medkit'
import {
  QuestionnaireStepper,
  questionnaireStepperProgress,
  questionnaireStepperVariants,
} from './questionnaire-stepper'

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

const group = () => screen.getByRole('radiogroup')
const choose = (name: string) => within(group()).getByRole('radio', { name })
const next = () => screen.getByRole('button', { name: /Next/ })

describe('QuestionnaireStepper', () => {
  it('shows one question at a time with progress, large choices and Back/Next', () => {
    render(<QuestionnaireStepper questionnaire={checkIn} onSubmit={() => {}} />)
    const form = screen.getByRole('form', { name: 'Mood check-in' })
    expect(form).toHaveAttribute('data-slot', 'questionnaire-stepper')
    expect(within(form).getByText('Source: Illustrative demo questions')).toBeInTheDocument()
    expect(within(form).getByText('Question 1 of 3')).toBeInTheDocument()
    expect(within(form).getByRole('progressbar', { name: 'Progress' })).toHaveAttribute(
      'aria-valuetext',
      'Question 1 of 3',
    )
    expect(within(form).getByRole('group', { name: 'Trouble falling asleep' })).toBeInTheDocument()
    expect(within(form).queryByText('Little energy')).not.toBeInTheDocument()
    expect(within(group()).getAllByRole('radio')).toHaveLength(4)
    expect(within(form).getByRole('button', { name: 'Back' })).toBeDisabled()
    expect(next()).toBeEnabled()
    expect(within(form).getByText('Score so far: 0 of 9')).toBeInTheDocument()
  })

  it('will not move on from an unanswered required question', async () => {
    const user = userEvent.setup({ delay: null })
    render(<QuestionnaireStepper questionnaire={checkIn} onSubmit={() => {}} />)
    await user.click(next())
    expect(screen.getByRole('alert')).toHaveTextContent('Choose one answer.')
    expect(group()).toHaveAttribute('aria-invalid', 'true')
    expect(choose('Not at all')).toHaveFocus()
    expect(screen.getByText('Question 1 of 3')).toBeInTheDocument()
    await user.click(choose('Some days'))
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  }, 15000)

  it('steps forward and back, keeping the answers and moving focus to the question', async () => {
    const user = userEvent.setup({ delay: null })
    render(<QuestionnaireStepper questionnaire={checkIn} onSubmit={() => {}} />)
    await user.click(choose('Most days'))
    await user.click(next())
    expect(screen.getByText('Question 2 of 3')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Little energy' })).toHaveFocus()
    expect(screen.getByText('Score so far: 2 of 9')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Back' }))
    expect(screen.getByText('Question 1 of 3')).toBeInTheDocument()
    expect(choose('Most days')).toBeChecked()
  }, 15000)

  it('works from the keyboard: Space chooses, Tab and Enter go to the next question', async () => {
    const user = userEvent.setup({ delay: null })
    render(<QuestionnaireStepper questionnaire={checkIn} onSubmit={() => {}} />)
    await user.tab()
    await user.keyboard(' ')
    expect(choose('Not at all')).toBeChecked()
    await user.tab()
    expect(next()).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(screen.getByText('Question 2 of 3')).toBeInTheDocument()
  }, 15000)

  it('lets an optional question be skipped and submits the base response with score and band', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn(() => Promise.resolve())
    render(
      <QuestionnaireStepper
        questionnaire={checkIn}
        onSubmit={onSubmit}
        now={new Date('2026-12-14T09:00:00Z')}
      />,
    )
    await user.click(choose('Most days'))
    await user.click(next())
    await user.click(choose('Some days'))
    await user.click(next())
    expect(screen.getByText('Question 3 of 3')).toBeInTheDocument()
    expect(screen.getByRole('group', { name: /Anything else/ })).toHaveTextContent('(Optional)')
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
    expect(status).toHaveTextContent('3 out of 9')
    expect(status).toHaveTextContent('Moderate (band from the application)')
    await user.click(within(status).getByRole('button', { name: 'Start again' }))
    expect(screen.getByText('Question 1 of 3')).toBeInTheDocument()
  }, 15000)

  it('hides the score when asked and reports a failed send in words', async () => {
    const user = userEvent.setup({ delay: null })
    render(
      <QuestionnaireStepper
        questionnaire={checkIn}
        onSubmit={() => Promise.reject(new Error('no'))}
        showScore={false}
        initial={{ q1: 0, q2: 0 }}
      />,
    )
    expect(screen.queryByText(/Score so far/)).not.toBeInTheDocument()
    await user.click(next())
    await user.click(next())
    await user.click(screen.getByRole('button', { name: 'Submit answers' }))
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Something went wrong. Please try again.',
    )
    expect(screen.getByRole('form', { name: 'Mood check-in' })).toHaveAttribute(
      'data-status',
      'error',
    )
  }, 15000)

  it('takes a custom submit label and forwards props', () => {
    render(
      <QuestionnaireStepper
        questionnaire={{ ...checkIn, questions: checkIn.questions.slice(0, 1) }}
        onSubmit={() => {}}
        submitLabel="Finish"
        id="check-in"
        className="max-w-md"
      />,
    )
    const form = screen.getByRole('form', { name: 'Mood check-in' })
    expect(form).toHaveAttribute('id', 'check-in')
    expect(form).toHaveClass('max-w-md')
    expect(screen.getByText('Question 1 of 1')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Finish' })).toBeInTheDocument()
    expect(questionnaireStepperProgress(2, 9)).toBe('Question 3 of 9')
  })

  it.each(['default', 'outline', 'plain'] as const)(
    'renders the %s look with the same content',
    (variant) => {
      render(
        <QuestionnaireStepper
          questionnaire={checkIn}
          onSubmit={() => {}}
          variant={variant}
          dense
        />,
      )
      const form = screen.getByRole('form', { name: 'Mood check-in' })
      expect(form).toHaveAttribute('data-variant', variant)
      expect(form).toHaveAttribute('data-dense', 'true')
      expect(form).toHaveClass(...questionnaireStepperVariants({ variant, dense: true }).split(' '))
      expect(screen.getByText('Question 1 of 3')).toBeInTheDocument()
      expect(within(group()).getAllByRole('radio')).toHaveLength(4)
    },
  )
})
