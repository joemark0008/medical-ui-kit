# Implementation Plan: Patient Card

**Branch**: `006-patient-card` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

A `patient-card` registry item (category patient): a compact patient summary for ward lists,
dashboard tiles, search results and side panels. Identity row (avatar, name, sex, MRN, DOB and
age), a flag row (allergies summary, code status, isolation precautions, alerts) using the
`medkit-theme` status tokens paired with words, and an optional facts list (primary care
provider, payer, contact). The whole card becomes a button-like control when `onSelect` is
given; an `actions` slot never triggers it. `variant` (`default`, `plain`, `outline`) from an
exported `patientCardVariants` map plus `dense`, and a `loading` skeleton.

## Technical Context

**Language/Version**: TypeScript strict, React 19
**Primary Dependencies**: shadcn `avatar`, `badge`, `skeleton`;
`class-variance-authority`; `lucide-react` (`ShieldAlert`, `HeartPulse`, `Biohazard`,
`TriangleAlert`); `@medkit/medkit-utils` (`formatAge`, `formatDate`, `initials`);
`@medkit/medkit-theme` tokens `medkit-abnormal|critical|normal` and soft tints
**Testing**: Vitest + React Testing Library, `@testing-library/user-event`
**Constraints**: theme tokens only; every flag in words; no list semantics; fictional demo data;
patient shape a superset of `PatientBannerPatient`

## Constitution Check

- **I. You own the code**: one file; the code-status and precaution vocabularies and the flag
  treatments live in small tables at the top for in-place editing. ✔
- **II. Build on shadcn**: `Avatar`, `Badge`, `Skeleton`; the root is a `section` like the banner; prominence through the
  theme tokens the item depends on; `cva` like `buttonVariants`. ✔
- **III. Accessible**: root is a `section` labelled by the patient's name; with `onSelect` the
  root gets `role="button"`, `tabIndex=0`, Enter/Space handling and a focus ring; flags are
  text with their kind in a visually hidden prefix where the badge alone would be ambiguous;
  `aria-busy` while loading; tests use `getByRole`/`getByLabelText`. ✔
- **IV. Clinical honesty**: the card displays what it is given; it never infers a code status
  or allergy status, and "allergies omitted" is distinct from "no known allergies". ✔
- **V. Simplicity**: no shared "flag" primitive (the first item that needs flags); facts are
  a plain `dl`; no context or provider. ✔

## Project Structure

```text
specs/006-patient-card/{spec,plan,research,data-model,quickstart,tasks}.md, contracts/
apps/www/registry.json                              # + patient-card
apps/www/registry/medkit/patient-card/
├── patient-card.tsx
└── patient-card.test.tsx
apps/www/src/demos/patient-card.tsx                 # list of cards, look switch, dense toggle
apps/www/src/docs/registry.tsx                      # + manifest entry
packages/react/src/index.ts                         # + export
.changeset/patient-card.md
README.md                                           # + row, roadmap line removed
```

## Design

- Types: `PatientCardPatient extends Patient` (the shared record in `@/lib/medkit`: `id?`, `name`, `mrn`,
  `dateOfBirth`, `sex?`, `photoUrl?`, `allergies?`, `lastVisit?`, `status?`) plus `codeStatus?`, `precautions?`,
  `alerts?`, `primaryCareProvider?`, `payer?`, `contact?: { phone?, email? }`. The shape is
  extended, not copied, so one object feeds the banner, the table designs and the card.
- `PatientCard` props: `patient`, `now`, `variant`, `dense`, `onSelect`, `actions`,
  `loading`, `maxAllergies` (default 3), `...section` props minus `onSelect`.
- `patientCardVariants = cva('relative flex flex-col', { variants: { variant: { default:
'bg-card text-card-foreground rounded-xl border shadow-sm', plain: 'bg-transparent',
outline: 'rounded-xl border' }, dense: { true: 'gap-2 p-3', false: 'gap-3 p-4' } } })`.
  Interactive classes (`cursor-pointer hover:bg-muted/50 focus-visible:ring-2 ...`) are added
  only when `onSelect` is set, outside the variant map so they are identical in every look.
- Identity row: `Avatar` (`size-10`, dense `size-8`); `h3` name (`truncate`, `title`);
  sex `Badge variant="outline"`; `dl` with MRN (`font-mono`) and DOB + age. Dense drops the
  DOB text but keeps the age next to the sex.
- Flags: a `ul`-free `div` of `Badge`s, each with an icon, a visually hidden kind prefix
  ("Code status: ") and the value. Treatments via small maps:
  `codeStatusLabel`, `precautionLabel`, and `flagTone: { critical, abnormal, neutral }`
  mapping to `text-medkit-* border-medkit-*/40 bg-medkit-*-soft`. Alerts reuse the abnormal
  tone with `TriangleAlert` (see research: no warning token). Allergies: first `maxAllergies`
  names and "+N", full list in `title` and in the hidden text.
- Facts: `dl` with `dt` labels ("PCP", "Payer", "Phone", "Email"), omitted when empty or
  dense.
- Interaction: `onSelect` → `role="button"`, `tabIndex=0`, `onClick`, `onKeyDown` for Enter and
  Space (only when `event.target === event.currentTarget`, same as `patient-table`). Actions
  wrapper stops `click` and `keydown` propagation.
- Loading: skeleton avatar, two text bars, two badge bars; `aria-busy`; `aria-label` "Loading
  patient"; no `role="button"`.
- Root: `data-slot="patient-card"`, `data-variant`, `data-dense`, `aria-label` = name.
- Demo: three fictional patients in a responsive grid, `ToggleGroup` for the look, `Toggle`
  for dense, a selected-name readout, an actions menu button on each card.

## Complexity Tracking

None.
