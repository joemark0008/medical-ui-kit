# Implementation Plan: Clinical Note

**Branch**: `021-clinical-note` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

A `clinical-note` registry item (category clinical): an `article` with a header (title, kind
word, status badge, byline, signing lines, tags, actions, collapse control) and the sections
as labelled regions of paragraphs. The record and `soapSections` go into `medkit-utils`.

## Constitution Check

- I: one file; tones at the top; words in `medkit-utils`. ✔
- II: `Badge`, `Button`, `Skeleton`; cva on a bare `article` (the note is a document, not a
  card: `plain` must leave no frame for print); tokens only. ✔
- III: article named by the title, sections named by headings, collapse `Button` with
  `aria-expanded`/`aria-controls`; tests through `getByRole`. ✔
- IV: status is the record's; no content is generated. ✔
- V: no rich text, no editing, no versions. ✔

## Design

- `clinicalNoteVariants = cva('flex min-w-0 flex-col rounded-xl', { variant: { default:
card surface + ring, plain: '', outline: ring }, dense: { true: 'gap-2 p-3 text-sm', false:
'gap-4 p-4 sm:p-5' } })`.
- `noteParagraphs(body)`: normalise CRLF, split on blank lines, trim; rendered with
  `whitespace-pre-line` so single breaks stay.
- `NoteSectionBlock`: `section aria-labelledby` + `h4` + paragraphs or "No content".
- `ClinicalNote`: header (h3 title, kind word, status badge with icon, byline, signing line,
  tags; actions + collapse button), body `div#bodyId` with the sections when open.

## Complexity Tracking

None.
