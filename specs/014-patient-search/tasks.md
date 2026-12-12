# Tasks: Patient Search

**Input**: `specs/014-patient-search/spec.md`, `plan.md`, `data-model.md`, `research.md`,
`contracts/patient-search.md`

## Phase 1: Setup

- [x] T001 Add the `command` primitive with `npx shadcn@4.24.1 add command` in `apps/www`
      (pulls `dialog`, `input-group`, `input`, `textarea`; `button` kept as is), confirm
      `avatar`, `badge`, `skeleton` exist in `apps/www/src/components/ui/`, `cmdk` in
      `apps/www/package.json`; create `apps/www/registry/medkit/patient-search/`
- [x] T002 [P] Add `cmdk` to `packages/react/package.json` dependencies and to the `external`
      list in `packages/react/tsdown.config.ts`

## Phase 2: Foundational

- [x] T003 `matchPatients` + `MatchPatientsOptions` in `apps/www/registry/medkit/lib/medkit.ts`
      per `data-model.md` (`matchPatients`: minLength default, MRN-prefix bucket then substring
      bucket, stable, new array) with tests in `apps/www/registry/medkit/lib/medkit.test.ts`
- [x] T004 Words table `patientSearchText`, `sexLabel`, `patientSearchVariants` cva
      (`default` | `plain` | `inline`, `dense`), `listLook`, `PatientSearchVariant`,
      `PatientSearchProps` per `contracts/patient-search.md` in
      `apps/www/registry/medkit/patient-search/patient-search.tsx`

## Phase 3: User Story 1 - Find a patient by name or record number (P1)

**Goal**: controlled query, consumer-owned results rendered as identity rows with highlighting.
**Independent test**: render with a query and three matches; rows show name, sex + age, MRN,
DOB, status; typing calls `onQueryChange` per keystroke; the matched stretch is a `mark`.

- [x] T005 [US1] `PatientSearch` root (`Command shouldFilter={false}`, `label`, `data-slot`,
      `data-variant`, `data-dense`), controlled/uncontrolled query (`data-model.md` Props →
      derived state: `q`), `CommandInput` with `placeholder`, results `CommandGroup` of
      `CommandItem`s (value `id ?? mrn`, `data-model.md` Patient.id) and the default row body
      `PatientSearchResult` (avatar, name, sex word + age via `now`, MRN mono, DOB, status badge
      via `patientStatusLabel`; `data-model.md` Patient.sex, Patient.status) in
      `apps/www/registry/medkit/patient-search/patient-search.tsx`
- [x] T006 [US1] `Highlight` (literal case-insensitive `indexOf`, `<mark>`, off when
      `highlight={false}` or no query) in
      `apps/www/registry/medkit/patient-search/patient-search.tsx`
- [x] T007 [US1] Tests (jsdom stubs for `ResizeObserver` and `scrollIntoView`): rows and
      identity, controlled typing, invalid DOB, highlight on name and MRN with regex characters,
      `highlight={false}` in `apps/www/registry/medkit/patient-search/patient-search.test.tsx`

## Phase 4: User Story 2 - Pick a patient with the keyboard or the mouse (P1)

**Goal**: arrow keys move the active row, Enter and click call `onSelect(patient)`.
**Independent test**: ArrowDown + Enter → second patient; click → that row's patient; two rows
with the same name and different ids both present and pick independently; no handler → no error.

- [x] T008 [US2] `onSelect` wiring on each `CommandItem` (closure over the patient), `loop`
      left off, in `apps/www/registry/medkit/patient-search/patient-search.tsx`
- [x] T009 [US2] Tests with `user-event`: keyboard navigation and Enter, click, duplicate names,
      no handler in `apps/www/registry/medkit/patient-search/patient-search.test.tsx`

## Phase 5: User Story 3 - Understand what the box is doing (P2)

**Goal**: too-short hint, loading skeletons + busy, empty message, "N more" line, "Recent" group.
**Independent test**: one-character query → hint; `loading` → skeletons and `aria-busy`; empty
results → "No patients match"; 10 results with cap 8 → 8 options + "2 more, refine your search";
empty query + recent → "Recent" group of selectable rows.

- [x] T010 [US3] State priority (loading → recent → too short → empty → results + more) per
      `data-model.md` Props → derived state (`tooShort`, `showRecent`, `shown`, `more`),
      skeleton rows with `loadingRows`, `aria-busy`, `CommandEmpty` with `emptyMessage`,
      "Recent" `CommandGroup`, more line in
      `apps/www/registry/medkit/patient-search/patient-search.tsx`
- [x] T011 [US3] Tests for hint (default and custom `minLength`, 0 disables, trimmed query),
      loading, empty (default and custom message), `maxResults` + more line not an option,
      recent group and its selection, recent hidden once a query exists in
      `apps/www/registry/medkit/patient-search/patient-search.test.tsx`

## Phase 6: User Story 4 - Fit the box into the desk, a dialog and a header (P2)

**Goal**: variants, dense, label, `renderResult`, inline list visibility.
**Independent test**: each variant yields the same options and states; inline hides the list
with an empty query and shows it with a query; dense rows have no avatar; custom renderer output
appears and picking still works; the combobox is named by `label`.

- [x] T012 [US4] `variant`/`dense` application (`listLook`, inline `showList` rule from
      `data-model.md`), dense row (no avatar, no DOB), `renderResult`, `label` and `className`
      merge, rest props forwarded in
      `apps/www/registry/medkit/patient-search/patient-search.tsx`
- [x] T013 [US4] Tests: every variant through the same queries (options, hint, empty, more),
      data attributes and classes, inline visibility, dense, `renderResult`, label/placeholder,
      `patientSearchVariants` export in
      `apps/www/registry/medkit/patient-search/patient-search.test.tsx`

## Phase 7: Ship

- [x] T014 [P] Registry entry per `contracts/patient-search.md` and the `medkit-utils`
      description mention of `matchPatients` in `apps/www/registry.json`
- [x] T015 [P] Demo: twelve fictional patients, controlled search with `matchPatients`, recent,
      readout, variant `ToggleGroup`, dense `Toggle`, loading `Toggle`, `Dialog` composition in
      `apps/www/src/demos/patient-search.tsx`
- [x] T016 [P] Manifest entry (description, dependsOn, usage, props) in
      `apps/www/src/docs/registry.tsx`
- [x] T017 [P] Export line in `packages/react/src/index.ts`; changeset
      `.changeset/patient-search.md` (minor); README components row, live count and roadmap
      line; ROADMAP row 8 status `live`
- [x] T018 Prettier on touched files, `npm run lint`, `npm run format:check`,
      `npm run typecheck`, `npm test`, `npm run registry:build -w apps/www` +
      `ls apps/www/public/r/patient-search.json`, `npm run build -w packages/react`; verify
      per `quickstart.md`

## Dependencies

- T001 → T003/T004 → T005 → T006 → T008 → T010 → T012 (same file, sequential); each test task
  follows its implementation task. T002 and T014–T017 are parallel after T012; T018 last.
- MVP: Phases 3 and 4 give a working search with selection; Phase 5 makes it honest about
  its states; Phase 6 fits it to the three surfaces.
