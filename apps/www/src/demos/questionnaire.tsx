import { useState } from 'react'
import {
  QuestionnaireForm,
  type QuestionnaireVariant,
} from '@registry/medkit/questionnaire/questionnaire'
import type {
  Questionnaire as QuestionnaireRecord,
  QuestionnaireResponse,
} from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: QuestionnaireVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Made-up questions and bands for the demo. This is not a validated screening instrument:
// the application supplies its own questionnaire record, with its source named.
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

export function QuestionnaireDemo() {
  const [variant, setVariant] = useState<QuestionnaireVariant>('default')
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
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Questionnaire look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as QuestionnaireVariant)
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
          Show score
        </Toggle>
        <Toggle size="sm" variant="outline" pressed={fail} onPressedChange={setFail}>
          Fail sending
        </Toggle>
      </div>
      <p className="text-muted-foreground text-xs">
        The questions and bands below are made up for the demo. Supply your own questionnaire record
        and name its source.
      </p>
      <QuestionnaireForm
        questionnaire={moodCheckIn}
        variant={variant}
        dense={dense}
        showScore={showScore}
        now={new Date()}
        onSubmit={submit}
      />
      {last ? (
        <pre className="bg-muted overflow-x-auto rounded-lg p-3 text-xs">
          {JSON.stringify(last, null, 2)}
        </pre>
      ) : null}
    </div>
  )
}
