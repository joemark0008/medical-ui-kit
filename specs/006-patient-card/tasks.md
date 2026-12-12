# Tasks: Patient Card

**Input**: `specs/006-patient-card/spec.md`, `plan.md`, `data-model.md`, `contracts/patient-card.md`

## Phase 1: Setup

- [x] T001 Confirm `avatar`, `badge`, `card`, `skeleton` exist in `apps/www/src/components/ui/`
      and `class-variance-authority` is installed in `apps/www` and `packages/react` (all
      present from earlier items); create `apps/www/registry/medkit/patient-card/`

## Phase 2: Foundational

- [x] T002 Types, vocabularies and `patientCardVariants` in
      `apps/www/registry/medkit/patient-card/patient-card.tsx`: `PatientCardPatient` per
      `data-model.md` (`PatientCardPatient.sex`, `.allergies`, `.codeStatus`, `.precautions`,
      `.alerts`, `.contact`), `codeStatusLabel`, `precautionLabel`, `sexLabel`, the cva map
      (`default` | `plain` | `outline`, `dense`), `PatientCardVariant`, `PatientCardProps` per
      `contracts/patient-card.md`

## Phase 3: User Story 1 - Identify the patient at a glance (P1)

**Goal**: identity row with avatar, name, sex, MRN, DOB and age.
**Independent test**: render one fictional patient; name is the heading, MRN labelled and
verbatim, DOB in house format with age, sex as a word, initials in the avatar; photo replaces
initials; long name truncates with `title`.

- [x] T003 [US1] `PatientCard` root (`section`, `data-slot`, `data-variant`, `data-dense`,
      `aria-label`) and the identity row in
      `apps/www/registry/medkit/patient-card/patient-card.tsx`; invalid DOB shows raw text, no
      age (`data-model.md` derived values)
- [x] T004 [US1] Tests for identity, avatar fallback, fixed `now`, truncation `title` in
      `apps/www/registry/medkit/patient-card/patient-card.test.tsx`

## Phase 4: User Story 2 - See the safety flags before acting (P1)

**Goal**: flag row for allergies, code status, precautions, alerts in words with tones.
**Independent test**: render with allergies, `dnr`, `airborne` and two alerts; each flag names
its kind and value; no flags → no row.

- [x] T005 [US2] Flag row and `flagTone` map in
      `apps/www/registry/medkit/patient-card/patient-card.tsx`: allergy summary with
      `maxAllergies` and "+N" (`data-model.md` `PatientCardPatient.allergies`: `[]` → "No known
      allergies", omitted → no flag), code status (`PatientCardPatient.codeStatus`, non-full →
      critical), precautions (`PatientCardPatient.precautions`, abnormal), alerts
      (`PatientCardPatient.alerts`, abnormal, `TriangleAlert`); row omitted when empty
- [x] T006 [US2] Tests for each flag kind, tone data attributes, hidden kind prefixes, "+N",
      empty-vs-omitted allergies, absent row in
      `apps/www/registry/medkit/patient-card/patient-card.test.tsx`

## Phase 5: User Story 3 - Use the card in a list, a grid and a search result (P2)

**Goal**: `onSelect`, `actions`, facts, variants, dense, loading.
**Independent test**: click/Enter/Space call back with the patient; action click does not;
facts list present in normal density and absent in dense; every variant keeps the same text;
loading is busy with no patient text.

- [x] T007 [US3] `onSelect` (role button, tabIndex, Enter/Space on the root only), `actions`
      wrapper stopping propagation, facts `dl` (`data-model.md`
      `PatientCardPatient.primaryCareProvider`, `.payer`, `.contact`), dense behaviour, and the
      `loading` skeleton in `apps/www/registry/medkit/patient-card/patient-card.tsx`
- [x] T008 [US3] Tests for selection (mouse + keyboard), actions isolation, facts, dense,
      every variant through the same queries, `patientCardVariants` export, loading in
      `apps/www/registry/medkit/patient-card/patient-card.test.tsx`

## Phase 6: Ship

- [x] T009 [P] Registry entry (`registryDependencies`, `dependencies`, `categories` per
      `contracts/patient-card.md`) in `apps/www/registry.json`
- [x] T010 [P] Demo with three fictional patients, look switch, dense toggle, selection readout,
      per-card action in `apps/www/src/demos/patient-card.tsx`
- [x] T011 [P] Manifest entry (description, dependsOn, usage, props) in
      `apps/www/src/docs/registry.tsx`
- [x] T012 [P] Export line in `packages/react/src/index.ts`; changeset `.changeset/patient-card.md`
      (minor); README components row and roadmap line
- [x] T013 Lint, format, typecheck, tests, `registry:build` output check, `packages/react`
      build; verify the docs page per `quickstart.md`

## Dependencies

- T002 → T003 → T005 → T007 (same file, sequential). Each test task follows its
  implementation task. T009–T012 parallel after T007; T013 last.
- MVP: Phase 3 alone renders a usable identity card; Phase 4 makes it a patient card.
