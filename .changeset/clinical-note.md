---
'@joemark0008/medkit': minor
---

New `ClinicalNote`: one note as a document with the kind or title, author and role, time, the
status as a word (Draft in the abnormal tone, Signed in the normal tone, Amended) with signing
and cosigning lines, tags, and its sections as labelled regions with paragraphs and line breaks
kept. `variant` (`default`, `plain`, `outline`) via `clinicalNoteVariants`, `dense`,
`collapsible` / `defaultCollapsed`, `timeZone`, `actions`, `loading`; `NoteSectionBlock` and
`noteParagraphs` exported. `medkit-utils` gains the `ClinicalNoteRecord` and `NoteSection` records,
`NoteKind`, `NoteStatus`, their word tables and `soapSections`.
