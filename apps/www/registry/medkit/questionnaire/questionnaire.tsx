import { useId, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CheckCircle2, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  scoreQuestionnaire,
  type Questionnaire as QuestionnaireRecord,
  type QuestionnaireOption,
  type QuestionnaireResponse,
} from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Vocabulary. Edit the words here to match the setting or language. The questions, answer
 * choices and score bands come from the application's `Questionnaire` record.
 */
export const questionnaireLabel = {
  source: 'Source',
  scoreSoFar: 'Score so far',
  of: 'of',
  answered: 'answered',
  score: 'Score',
  bandNote: 'band from the application',
  submit: 'Submit answers',
  sending: 'Sending…',
  sent: 'Thank you. Your answers were received.',
  startAgain: 'Start again',
  failed: 'Something went wrong. Please try again.',
  optional: 'Optional',
} as const

/** Validation messages. */
export const questionnaireError = {
  unanswered: 'Choose one answer.',
} as const

/**
 * Looks of the questionnaire. A variant changes the frame only: questions, words and
 * behaviour are the same in every one. To add a look, add a key here.
 */
export const questionnaireVariants = cva('flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border p-6 shadow-sm',
      /** No frame, no surface: for a page section or a dialog. */
      plain: '',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border p-6',
    },
    /** Answer choices in a row and tighter spacing. */
    dense: {
      true: 'gap-4',
      false: 'gap-8',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type QuestionnaireVariant = NonNullable<
  VariantProps<typeof questionnaireVariants>['variant']
>

export type QuestionnaireStatus = 'idle' | 'submitting' | 'sent' | 'error'

export interface QuestionnaireFormProps
  extends
    Omit<ComponentProps<'form'>, 'onSubmit' | 'title'>,
    VariantProps<typeof questionnaireVariants> {
  /** The questions, answer choices and score bands, as the application defines them. */
  questionnaire: QuestionnaireRecord
  /** Receives the answers with their score. Return a promise to show the sending and sent states. */
  onSubmit: (response: QuestionnaireResponse) => void | Promise<void>
  /** Answers already given, by question id. */
  initial?: Record<string, number>
  /** Show the running score and the final score in words. Defaults to true. */
  showScore?: boolean
  /** Time stamped on the response as `answeredAt`; omitted when not given. */
  now?: Date
  submitLabel?: ReactNode
}

type Answers = Record<string, number | undefined>

/** The highest score the questionnaire can give: every question at its highest option. */
export function questionnaireMaxScore(questionnaire: QuestionnaireRecord): number {
  return questionnaire.questions.reduce((sum, question) => {
    const options = question.options ?? questionnaire.options
    return sum + Math.max(0, ...options.map((option) => option.value))
  }, 0)
}

/** Ids of the required questions without an answer, in order. */
export function unansweredQuestions(
  questionnaire: QuestionnaireRecord,
  answers: Answers,
): string[] {
  return questionnaire.questions
    .filter((question) => question.required !== false && answers[question.id] === undefined)
    .map((question) => question.id)
}

/**
 * A scored screening questionnaire: one radio group per question, a running score, the
 * unanswered questions marked on submit, and the score with its band in words when sent.
 * Bands and their words come from the application; the component only adds the numbers up.
 */
export function QuestionnaireForm({
  questionnaire,
  onSubmit,
  initial,
  showScore = true,
  now,
  submitLabel = questionnaireLabel.submit,
  variant,
  dense,
  className,
  ...props
}: QuestionnaireFormProps) {
  const look: QuestionnaireVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [answers, setAnswers] = useState<Answers>(() => ({ ...initial }))
  const [errors, setErrors] = useState<Set<string>>(() => new Set())
  const [status, setStatus] = useState<QuestionnaireStatus>('idle')
  const [result, setResult] = useState<{ score: number; band?: string }>()
  const refs = useRef<Record<string, HTMLElement | null>>({})

  const max = questionnaireMaxScore(questionnaire)
  const answeredCount = questionnaire.questions.filter(
    (question) => answers[question.id] !== undefined,
  ).length
  const running = scoreQuestionnaire(questionnaire, answers)

  const groupId = (questionId: string) => `${id}-${questionId}`
  const errorId = (questionId: string) => `${id}-${questionId}-error`

  function answer(questionId: string, value: number) {
    setAnswers((current) => ({ ...current, [questionId]: value }))
    if (errors.has(questionId)) {
      setErrors((current) => {
        const next = new Set(current)
        next.delete(questionId)
        return next
      })
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const missing = unansweredQuestions(questionnaire, answers)
    setErrors(new Set(missing))
    if (missing.length > 0) {
      refs.current[missing[0]]?.focus()
      return
    }
    const given: Record<string, number> = {}
    for (const [key, value] of Object.entries(answers)) {
      if (value !== undefined) given[key] = value
    }
    const scored = scoreQuestionnaire(questionnaire, given)
    const response: QuestionnaireResponse = {
      questionnaireId: questionnaire.id,
      answers: given,
      score: scored.score,
      band: scored.band,
      answeredAt: now ? now.toISOString() : undefined,
    }
    setStatus('submitting')
    try {
      await onSubmit(response)
      setResult(scored)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  function reset() {
    setAnswers({ ...initial })
    setErrors(new Set())
    setResult(undefined)
    setStatus('idle')
  }

  const rootClass = cn(questionnaireVariants({ variant: look, dense: isDense }), className)

  if (status === 'sent') {
    return (
      <section
        data-slot="questionnaire"
        data-variant={look}
        data-dense={isDense || undefined}
        data-status={status}
        role="status"
        aria-label={questionnaire.title}
        className={rootClass}
      >
        <p className="flex items-start gap-2">
          <CheckCircle2 aria-hidden="true" className="text-medkit-normal mt-0.5 size-5 shrink-0" />
          <span>{questionnaireLabel.sent}</span>
        </p>
        {showScore && result ? (
          <p className="font-medium">
            {questionnaireLabel.score} {result.score}
            {result.band ? (
              <>
                : {result.band}{' '}
                <span className="text-muted-foreground font-normal">
                  ({questionnaireLabel.bandNote})
                </span>
              </>
            ) : null}
          </p>
        ) : null}
        <div>
          <Button type="button" variant="outline" onClick={reset}>
            {questionnaireLabel.startAgain}
          </Button>
        </div>
      </section>
    )
  }

  const submitting = status === 'submitting'

  const choices = (
    questionId: string,
    options: QuestionnaireOption[],
    invalid: boolean,
    required: boolean,
  ) => (
    <RadioGroup
      name={questionId}
      value={answers[questionId] === undefined ? '' : String(answers[questionId])}
      onValueChange={(value) => answer(questionId, Number(value))}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? errorId(questionId) : undefined}
      aria-required={required || undefined}
      className={cn('gap-2', isDense && 'flex flex-wrap gap-x-4')}
    >
      {options.map((option, index) => {
        const optionId = `${groupId(questionId)}-${index}`
        return (
          <Field key={optionId} orientation="horizontal" className="w-auto items-center">
            <RadioGroupItem
              id={optionId}
              value={String(option.value)}
              ref={
                index === 0
                  ? (el) => {
                      refs.current[questionId] = el
                    }
                  : undefined
              }
            />
            <FieldLabel htmlFor={optionId} className="font-normal">
              {option.label}
            </FieldLabel>
          </Field>
        )
      })}
    </RadioGroup>
  )

  return (
    <form
      data-slot="questionnaire"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={status}
      noValidate
      aria-labelledby={`${id}-title`}
      onSubmit={submit}
      className={rootClass}
      {...props}
    >
      <div className="flex flex-col gap-1">
        <h2
          id={`${id}-title`}
          className={cn('leading-tight font-semibold', isDense ? 'text-lg' : 'text-xl')}
        >
          {questionnaire.title}
        </h2>
        {questionnaire.instructions ? (
          <p className="text-muted-foreground text-sm">{questionnaire.instructions}</p>
        ) : null}
        {questionnaire.source ? (
          <p className="text-muted-foreground text-xs">
            {questionnaireLabel.source}: {questionnaire.source}
          </p>
        ) : null}
      </div>

      {status === 'error' ? (
        <p role="alert" className="text-destructive flex items-start gap-2 text-sm">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {questionnaireLabel.failed}
        </p>
      ) : null}

      <FieldGroup className={isDense ? 'gap-5' : 'gap-7'}>
        {questionnaire.questions.map((question, index) => {
          const invalid = errors.has(question.id)
          const required = question.required !== false
          return (
            <FieldSet key={question.id} data-invalid={invalid || undefined}>
              <FieldLegend variant="label" className="font-medium">
                {index + 1}. {question.text}
                {required ? null : (
                  <span className="text-muted-foreground font-normal">
                    {' '}
                    ({questionnaireLabel.optional})
                  </span>
                )}
              </FieldLegend>
              {choices(question.id, question.options ?? questionnaire.options, invalid, required)}
              <FieldError id={errorId(question.id)}>
                {invalid ? questionnaireError.unanswered : undefined}
              </FieldError>
            </FieldSet>
          )
        })}
      </FieldGroup>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={submitting} aria-busy={submitting || undefined}>
          {submitting ? questionnaireLabel.sending : submitLabel}
        </Button>
        {showScore ? (
          <FieldDescription aria-live="polite" className="text-sm">
            {questionnaireLabel.scoreSoFar}: {running.score} {questionnaireLabel.of} {max} (
            {answeredCount} {questionnaireLabel.of} {questionnaire.questions.length}{' '}
            {questionnaireLabel.answered})
          </FieldDescription>
        ) : null}
      </div>
    </form>
  )
}
