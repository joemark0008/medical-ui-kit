  {
    name: 'questionnaire-stepper',
    exportName: 'QuestionnaireStepper',
    title: 'Questionnaire (stepper)',
    designOf: 'questionnaire',
    design: 'Stepper',
    type: 'component',
    category: 'clinical',
    description:
      'The questionnaire one question at a time, for a phone or a waiting-room kiosk: large answer choices, "Question 3 of 9" with a progress bar, Back and Next, and the score out of the maximum with its band in words at the end, scored the same way as the form design. Same Questionnaire record and callbacks.',
    dependsOn: [
      'button',
      'field',
      'progress',
      'radio-group',
      'questionnaire',
      'medkit-utils',
      'medkit-theme',
    ],
    demo: QuestionnaireStepperDemo,
    demoSource: questionnaireStepperDemoSource,
    source: questionnaireStepperSource,
    usage: `import { QuestionnaireStepper } from '@/components/questionnaire-stepper'

<QuestionnaireStepper
  questionnaire={checkIn}
  onSubmit={async (response) => {
    await fetch('/api/questionnaires', { method: 'POST', body: JSON.stringify(response) })
  }}
/>`,
    props: [
      {
        name: 'questionnaire',
        type: 'Questionnaire',
        description:
          'The questions, shared or per-question answer choices, score bands and source, from the application.',
        required: true,
      },
      {
        name: 'onSubmit',
        type: '(response: QuestionnaireResponse) => void | Promise<void>',
        description:
          'Receives the answers with score and band, like QuestionnaireForm; a promise drives the sending and sent states.',
        required: true,
      },
      { name: 'initial', type: 'Record<string, number>', description: 'Answers already given.' },
      {
        name: 'showScore',
        type: 'boolean',
        description: 'Show the running score and the final score with its band. Default true.',
      },
      { name: 'now', type: 'Date', description: 'Stamped on the response as answeredAt.' },
      {
        name: 'submitLabel',
        type: 'ReactNode',
        description: 'Text of the button on the last question; defaults to "Submit answers".',
      },
      {
        name: 'variant',
        type: "'default' | 'outline' | 'plain'",
        description: 'Card, border only or no frame, from questionnaireStepperVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Smaller choices, one column, tighter spacing.' },
      { name: '...props', type: "ComponentProps<'form'>", description: 'Forwarded to the form.' },
    ],
  },
