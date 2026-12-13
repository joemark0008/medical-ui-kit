# questionnaire

## registry.json entry

```json
{
  "name": "questionnaire",
  "type": "registry:component",
  "title": "Questionnaire",
  "description": "Scored screening questionnaire from a Questionnaire record the application supplies (questions, shared or per-question answer choices, score bands, source): the source named, one radio group per numbered question, a running \"Score so far\" line announced politely, unanswered required questions marked on submit with focus to the first, and the score with its band in words once sent; QuestionnaireForm is the export (Questionnaire is the record type); MedKit ships no instrument and makes no clinical claim; default/plain/outline looks, dense layout with the choices in a row.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": [
    "button",
    "field",
    "radio-group",
    "@medkit/medkit-utils",
    "@medkit/medkit-theme"
  ],
  "files": [
    {
      "path": "registry/medkit/questionnaire/questionnaire.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["clinical"]
}
```

## src/docs/registry.tsx

```tsx
import { QuestionnaireDemo } from '@/demos/questionnaire'
import questionnaireDemoSource from '@/demos/questionnaire.tsx?raw'
import questionnaireSource from '@registry/medkit/questionnaire/questionnaire.tsx?raw'

  {
    name: 'questionnaire',
    exportName: 'QuestionnaireForm',
    title: 'Questionnaire',
    type: 'component',
    category: 'clinical',
    description:
      'A scored screening questionnaire the application defines: one radio group per question, a running score, unanswered questions marked on submit, and the score with its band in words. The export is QuestionnaireForm; MedKit ships no instrument, the bands and their words come from the application.',
    dependsOn: ['button', 'field', 'radio-group', 'medkit-utils', 'medkit-theme'],
    demo: QuestionnaireDemo,
    demoSource: questionnaireDemoSource,
    source: questionnaireSource,
    usage: `import { QuestionnaireForm } from '@/components/questionnaire'

<QuestionnaireForm
  questionnaire={myQuestionnaire}
  now={new Date()}
  onSubmit={async (response) => {
    await fetch('/api/responses', { method: 'POST', body: JSON.stringify(response) })
  }}
/>`,
    props: [
      { name: 'questionnaire', type: 'Questionnaire', description: 'Questions, answer choices, score bands and source, from the application.', required: true },
      { name: 'onSubmit', type: '(response: QuestionnaireResponse) => void | Promise<void>', description: 'Receives the answers with their score and band; a promise drives the sending and sent states.', required: true },
      { name: 'initial', type: 'Record<string, number>', description: 'Answers already given, by question id.' },
      { name: 'showScore', type: 'boolean', description: 'Show the running and final score. Defaults to true.' },
      { name: 'now', type: 'Date', description: 'Stamped on the response as answeredAt.' },
      { name: 'submitLabel', type: 'ReactNode', description: 'Button text; defaults to "Submit answers".' },
      { name: 'variant', type: '\'default\' | \'plain\' | \'outline\'', description: 'Look, from questionnaireVariants.' },
      { name: 'dense', type: 'boolean', description: 'Answer choices in a row, tighter spacing.' },
      { name: '...props', type: 'ComponentProps<\'form\'>', description: 'Forwarded to the form.' },
    ],
  },
```

## packages/react/src/index.ts

```ts
export * from '@registry/medkit/questionnaire/questionnaire'
```
