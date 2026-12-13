# Feature Specification: Consent Form (document)

**Feature**: `068-consent-form-document` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Sign a consent that reads like the paper form (P1)

A patient reads the consent as a document: a title block, the procedure and clinician, the
description as body text, each statement as a numbered paragraph with its own "I acknowledge
paragraph n" box, the decision, and a signature block (typed name on a line, date, relationship,
witness, interpreter) at the end. Submitting sends the same record as `consent-form`.

**Acceptance**: required paragraphs must be acknowledged to consent; declining needs only the
signature and changes the button to "Record decision"; problems are named in words and focus
moves to the first; saved and failed states are reported in words.

### User Story 2 - Print it or fit it to the page (P2)

A developer turns on `printable` for a Print button (hidden on paper with the other buttons) and
picks the paper, outline or plain look, and dense, without the content changing.

### Edge Cases

- No procedure/clinician: no facts list. No statements: no Statements section.
- Optional statements are marked "(Optional)" and are never required.
- Narrow containers stack the signature lines.

## Requirements

- **FR-001** Same props, `ConsentFormValues`, validation (`validateConsentForm`) and `onSubmit` as
  `consent-form`; one extra prop, `printable`.
- **FR-002** Each acknowledgement box is named by its paragraph number and described by the
  statement text.
- **FR-003** `variant` (default/outline/plain) from exported `consentFormDocumentVariants`,
  `dense`, `data-variant` on the root; variants change the paper only.
- **FR-004** Docs: lives on the Consent Form page (`designOf: 'consent-form'`, design "Document").

## Success Criteria

- **SC-001** Every look passes the same content tests.
- **SC-002** Printing shows the document without buttons, borders or shadow.

## Assumptions

- The base form keeps its look; it is labelled design "Form".
