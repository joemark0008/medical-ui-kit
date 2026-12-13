# Feature Specification: Questionnaire (stepper)

**Feature**: `069-questionnaire-stepper` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Answer one question at a time on a phone or kiosk (P1)

A patient sees a single question with large answer choices, "Question 3 of 9" and a progress
line, and moves with Back and Next. The last step submits; the thank-you screen shows the score
"out of" the maximum and the band in words, computed as the base does.

**Acceptance**: Next on an unanswered required question says "Choose one answer." and focuses the
first choice; optional questions can be skipped; Back keeps the answers; the submitted
`QuestionnaireResponse` equals the base form's for the same answers.

### User Story 2 - Fit the stepper to its place (P2)

A developer picks the card, outline or plain look and dense, and can hide the score, without the
questions or behaviour changing.

### Edge Cases

- A failed send is reported in words and keeps the answers.
- On a narrow container the choices stack in one column; on a wide one they sit two by two.
- Moving to a question moves focus to its heading so it is announced.

## Requirements

- **FR-001** Same `Questionnaire` record, `initial`, `showScore`, `now`, `submitLabel` and
  `onSubmit` as `questionnaire`; scoring through `scoreQuestionnaire`, `questionnaireMaxScore` and
  `unansweredQuestions`.
- **FR-002** Progress in words ("Question n of N") and as a labelled progress bar.
- **FR-003** `variant` (default/outline/plain) from exported `questionnaireStepperVariants`,
  `dense`, `data-variant` on the root; variants change the frame only.
- **FR-004** Docs: lives on the Questionnaire page (`designOf: 'questionnaire'`, design "Stepper").

## Success Criteria

- **SC-001** The whole questionnaire can be completed with the keyboard alone.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base form keeps its look; it is labelled design "Form". MedKit ships no instrument.
