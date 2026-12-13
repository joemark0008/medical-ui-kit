# Implementation Plan: Consent Form (document)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `consent-form-document` (button, checkbox, field, input, radio-group, separator,
  textarea, consent-form, medkit-utils, medkit-theme): `form` root with `@container/consent-doc`;
  centred serif title block, `dl` of facts, body text, `ol` of numbered statement paragraphs each
  with a `Checkbox`, decision `RadioGroup`, signature block with line-style inputs whose labels
  sit under the line, buttons `print:hidden`.
- Base: export `ConsentFormDraft` and `initialConsentFormDraft` from `consent-form` (no
  behaviour change); reuse `validateConsentForm` and `consentFormLabel`.
- Docs: `design: 'Form'` on the base, `designOf` + `design: 'Document'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/consent-form-document/consent-form-document.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] variants + dense + printable, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs entry), changeset
- [x] T005 checks
