import { useState } from 'react'
import {
  QuestionnaireStepper,
  type QuestionnaireStepperVariant,
} from '@registry/medkit/questionnaire-stepper/questionnaire-stepper'
import type {
  Questionnaire as QuestionnaireRecord,
  QuestionnaireResponse,
} from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: QuestionnaireStepperVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'outline', label: 'Outline' },
  { id: 'plain', label: 'Plain' },
]

// Made-up questions and bands, the same ones the base design shows. This is not a validated
// screening instrument: the application supplies its own questionnaire record.
const moodCheckIn: QuestionnaireRecord = {
  id: 'demo-mood-check-in',
  title: 'Mood check-in',
  instructions: 'Over the last week, how often did you notice the following?',
  source: 'Illustrative demo questions, not a clinical instrument',
  options: [
    { value: 0, label: 'Not at all' },
    { value: 1, label: 'Some days' },
    { value: 2, label: 'Most days' },
    { value: 3, label: 'Every day' },
  ],
  questions: [
    { id: 'sleep', text: 'Trouble falling or staying asleep' },
    { id: 'energy', text: 'Less energy than usual' },
    { id: 'appetite', text: 'Changes in appetite' },
    { id: 'focus', text: 'Trouble concentrating on everyday tasks' },
    { id: 'enjoyment', text: 'Less enjoyment of things you usually like' },
  ],
  bands: [
    { min: 0, max: 4, label: 'Low' },
    { min: 5, max: 9, label: 'Moderate' },
    { min: 10, max: 15, label: 'High' },
  ],
}

export function QuestionnaireStepperDemo() {
  const [variant, setVariant] = useState<QuestionnaireStepperVariant>('default')
  const [dense, setDense] = useState(false)
  const [showScore, setShowScore] = useState(true)
  const [fail, setFail] = useState(false)
  const [last, setLast] = useState<QuestionnaireResponse>()

  async function submit(response: QuestionnaireResponse) {
    await new Promise((resolve) => setTimeout(resolve, 800))
    if (fail) throw new Error('Pretend the network failed')
    setLast(response)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Stepper look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as QuestionnaireStepperVariant)
          }}
        >
          {variants.map((v) => (
            <ToggleGroupItem key={v.id} value={v.id}>
              {v.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Toggle size="sm" variant="outline" pressed={dense} onPressedChange={setDense}>
          Dense
        </Toggle>
        <Toggle size="sm" variant="outline" pressed={showScore} onPressedChange={setShowScore}>
          Score
        </Toggle>
        <Toggle size="sm" variant="outline" pressed={fail} onPressedChange={setFail}>
          Fail sending
        </Toggle>
      </div>
      <QuestionnaireStepper
        variant={variant}
        dense={dense}
        showScore={showScore}
        className="w-full max-w-2xl"
        questionnaire={moodCheckIn}
        onSubmit={submit}
      />
      {last ? (
        <pre className="bg-muted overflow-x-auto rounded-lg p-3 text-xs">
          {JSON.stringify(last, null, 2)}
        </pre>
      ) : null}
      <div className="flex flex-col gap-2">
        <p className="text-muted-foreground text-sm">
          On a phone-sized container the choices stack in one column.
        </p>
        <QuestionnaireStepper
          variant="outline"
          className="w-full max-w-sm"
          questionnaire={moodCheckIn}
          initial={{ sleep: 1 }}
          onSubmit={() => {}}
        />
      </div>
    </div>
  )
}
