import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CheckCircle2, ChevronLeft, ChevronRight, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, FieldContent, FieldError, FieldLabel, FieldTitle } from '@/components/ui/field'
import { Progress } from '@/components/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  questionnaireError,
  questionnaireLabel,
  questionnaireMaxScore,
  unansweredQuestions,
  type QuestionnaireFormProps,
  type QuestionnaireStatus,
} from '@/components/questionnaire'
import { scoreQuestionnaire, type QuestionnaireResponse } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Questionnaire, stepper design: the same `Questionnaire` record, `initial`, `showScore` and
 * `onSubmit` as `questionnaire`, asked one question at a time. Large answer choices, a progress
 * line ("Question 3 of 9"), Back and Next, and the score with its band at the end, computed the
 * same way as the base (`scoreQuestionnaire`). For a phone, a kiosk or a waiting-room tablet.
 */

/** Words of the stepper. The shared words come from `questionnaireLabel`. */
export const questionnaireStepperLabel = {
  question: 'Question',
  back: 'Back',
  next: 'Next',
  progress: 'Progress',
  outOf: 'out of',
} as const

/** "Question 3 of 9". */
export function questionnaireStepperProgress(index: number, total: number): string {
  return `${questionnaireStepperLabel.question} ${index + 1} ${questionnaireLabel.of} ${total}`
}

/**
 * Looks of the stepper. A variant changes the frame only: questions, words and behaviour are
 * the same in every one. To add a look, add a key here.
 */
export const questionnaireStepperVariants = cva('@container/q-stepper flex min-w-0 flex-col', {
  variants: {
    variant: {
      /** Framed card on the card surface, the house default. */
      default: 'bg-card text-card-foreground rounded-xl border p-6 shadow-sm',
      /** Border only, no surface fill or shadow. */
      outline: 'rounded-xl border p-6',
      /** No frame: for a full-screen kiosk page or a dialog. */
      plain: '',
    },
    /** Smaller choices and tighter spacing. Content is identical. */
    dense: { true: 'gap-4', false: 'gap-6' },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type QuestionnaireStepperVariant = NonNullable<
  VariantProps<typeof questionnaireStepperVariants>['variant']
>

export interface QuestionnaireStepperProps
  extends
    Omit<QuestionnaireFormProps, 'variant' | 'dense'>,
    VariantProps<typeof questionnaireStepperVariants> {}

type Answers = Record<string, number | undefined>

export function QuestionnaireStepper({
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
}: QuestionnaireStepperProps) {
  const look: QuestionnaireStepperVariant = variant ?? 'default'
  const isDense = dense ?? false
  const id = useId()
  const [answers, setAnswers] = useState<Answers>(() => ({ ...initial }))
  const [step, setStep] = useState(0)
  const [error, setError] = useState(false)
  const [status, setStatus] = useState<QuestionnaireStatus>('idle')
  const [result, setResult] = useState<{ score: number; band?: string }>()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const firstChoiceRef = useRef<HTMLButtonElement>(null)
  const moved = useRef(false)

  const questions = questionnaire.questions
  const total = questions.length
  const current = questions[Math.min(step, total - 1)]
  const last = step >= total - 1
  const max = questionnaireMaxScore(questionnaire)

  // Move focus to the new question so it is announced, but not on the first render.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus()
  }, [step])

  function go(to: number) {
    moved.current = true
    setError(false)
    setStep(to)
  }

  function answer(value: number) {
    setAnswers((prev) => ({ ...prev, [current.id]: value }))
    setError(false)
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!current) return
    if (current.required !== false && answers[current.id] === undefined) {
      setError(true)
      firstChoiceRef.current?.focus()
      return
    }
    if (!last) {
      go(step + 1)
      return
    }
    const missing = unansweredQuestions(questionnaire, answers)
    if (missing.length > 0) {
      go(questions.findIndex((q) => q.id === missing[0]))
      setError(true)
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
    moved.current = false
    setAnswers({ ...initial })
    setError(false)
    setResult(undefined)
    setStep(0)
    setStatus('idle')
  }

  const rootClass = cn(questionnaireStepperVariants({ variant: look, dense: isDense }), className)

  if (status === 'sent') {
    return (
      <section
        data-slot="questionnaire-stepper"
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
          <div className="bg-muted/50 flex flex-col items-center gap-1 rounded-lg p-6 text-center">
            <p className="text-muted-foreground text-sm">{questionnaireLabel.score}</p>
            <p className="text-4xl font-semibold tabular-nums">
              <span>{result.score}</span>{' '}
              <span className="text-muted-foreground text-base font-normal">
                {questionnaireStepperLabel.outOf} {max}
              </span>
            </p>
            {result.band ? (
              <p className="font-medium">
                <span>{result.band}</span>{' '}
                <span className="text-muted-foreground text-sm font-normal">
                  ({questionnaireLabel.bandNote})
                </span>
              </p>
            ) : null}
          </div>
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
  const options = current ? (current.options ?? questionnaire.options) : []
  const required = current ? current.required !== false : false
  const errorId = `${id}-error`
  const progressText = questionnaireStepperProgress(step, total)
  const running = scoreQuestionnaire(questionnaire, answers)

  return (
    <form
      data-slot="questionnaire-stepper"
      data-variant={look}
      data-dense={isDense || undefined}
      data-status={status}
      data-step={step + 1}
      noValidate
      aria-labelledby={`${id}-title`}
      onSubmit={submit}
      className={rootClass}
      {...props}
    >
      <div className="flex flex-col gap-1">
        <h2
          id={`${id}-title`}
          className={cn('leading-tight font-semibold', isDense ? 'text-base' : 'text-lg')}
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

      {total > 0 ? (
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
            <p id={`${id}-progress`} className="font-medium">
              {progressText}
            </p>
            {showScore ? (
              <p className="text-muted-foreground">
                {questionnaireLabel.scoreSoFar}: {running.score} {questionnaireLabel.of} {max}
              </p>
            ) : null}
          </div>
          <Progress
            value={((step + 1) / total) * 100}
            aria-label={questionnaireStepperLabel.progress}
            aria-valuetext={progressText}
          />
        </div>
      ) : null}

      {status === 'error' ? (
        <p role="alert" className="text-destructive flex items-start gap-2 text-sm">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {questionnaireLabel.failed}
        </p>
      ) : null}

      {current ? (
        <fieldset
          key={current.id}
          aria-labelledby={`${id}-question`}
          data-invalid={error || undefined}
          className="flex min-w-0 flex-col gap-4"
        >
          <h3
            id={`${id}-question`}
            ref={headingRef}
            tabIndex={-1}
            className={cn(
              'leading-snug font-semibold outline-none',
              isDense ? 'text-lg' : 'text-xl @md/q-stepper:text-2xl',
            )}
          >
            {current.text}
            {required ? null : (
              <span className="text-muted-foreground text-sm font-normal">
                {' '}
                ({questionnaireLabel.optional})
              </span>
            )}
          </h3>
          <RadioGroup
            name={current.id}
            value={answers[current.id] === undefined ? '' : String(answers[current.id])}
            onValueChange={(value) => answer(Number(value))}
            aria-labelledby={`${id}-question`}
            aria-invalid={error || undefined}
            aria-describedby={error ? errorId : undefined}
            aria-required={required || undefined}
            className={cn('grid gap-3', !isDense && '@md/q-stepper:grid-cols-2')}
          >
            {options.map((option, index) => {
              const optionId = `${id}-${current.id}-${index}`
              return (
                <FieldLabel key={optionId} htmlFor={optionId}>
                  <Field
                    orientation="horizontal"
                    className={cn('items-center', !isDense && 'min-h-14 px-4!')}
                  >
                    <RadioGroupItem
                      id={optionId}
                      value={String(option.value)}
                      ref={index === 0 ? firstChoiceRef : undefined}
                    />
                    <FieldContent>
                      <FieldTitle className={isDense ? 'text-sm' : 'text-base'}>
                        {option.label}
                      </FieldTitle>
                    </FieldContent>
                  </Field>
                </FieldLabel>
              )
            })}
          </RadioGroup>
          <FieldError id={errorId}>{error ? questionnaireError.unanswered : undefined}</FieldError>
        </fieldset>
      ) : null}

      <div className="flex items-center justify-between gap-2">
        <Button
          type="button"
          variant="outline"
          size={isDense ? 'default' : 'lg'}
          disabled={step === 0 || submitting}
          onClick={() => go(step - 1)}
        >
          <ChevronLeft data-icon="inline-start" aria-hidden="true" />
          {questionnaireStepperLabel.back}
        </Button>
        <Button
          type="submit"
          size={isDense ? 'default' : 'lg'}
          disabled={submitting || total === 0}
          aria-busy={submitting || undefined}
        >
          {last ? (
            submitting ? (
              questionnaireLabel.sending
            ) : (
              submitLabel
            )
          ) : (
            <>
              {questionnaireStepperLabel.next}
              <ChevronRight data-icon="inline-end" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
