# Implementation Plan: Patient Search

**Branch**: `014-patient-search` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

A `patient-search` registry item (category patient): a controlled patient lookup box for the
registration desk, the chart switcher and worklists. Built on the shadcn `command` primitive
(cmdk) with `shouldFilter={false}`: the consumer owns the query and the results, the item owns
the rows, the states and the keyboard interaction. Rows show avatar, name, sex and age, MRN in
mono, date of birth and status word, with the matched stretch of the name or MRN marked. States:
too-short hint, loading skeletons, empty message, "N more" cap line, "Recent" group on an empty
query. `variant` (`default`, `plain`, `inline`) from an exported `patientSearchVariants` map plus
`dense`. `medkit-utils` gains `matchPatients` for client-side lists and the demo.

## Technical Context

**Language/Version**: TypeScript strict, React 19
**Primary Dependencies**: shadcn `command` (cmdk 1.1.1, added with `npx shadcn@4.24.1 add
command`, which also pulled `dialog`, `input-group`, `input`, `textarea`), `avatar`, `badge`,
`skeleton`; `class-variance-authority`; `lucide-react` (`Loader2`); `@medkit/medkit-utils`
(`formatAge`, `formatDate`, `initials`, `patientStatusLabel`, `Patient`, `matchPatients`)
**Testing**: Vitest + React Testing Library, `@testing-library/user-event`; jsdom needs
`ResizeObserver` and `Element.prototype.scrollIntoView` stubs for cmdk (in the item's test file)
**Constraints**: theme tokens only; no filtering inside the item; literal (never regex) match
highlighting; no dialog or popover inside the item; fictional demo data

## Constitution Check

- **I. You own the code**: one file; the words (hint, empty, recent heading, more line) and
  the variant map sit in editable tables at the top. ✔
- **II. Build on shadcn**: `Command`, `CommandInput`, `CommandList`, `CommandEmpty`,
  `CommandGroup`, `CommandItem`, `Avatar`, `Badge`, `Skeleton`; `cva` like `buttonVariants`;
  status word via `patientStatusLabel`, neutral tone (no colour-only state). ✔
- **III. Accessible**: cmdk gives the input `role="combobox"` labelled by the `label`, the list
  `role="listbox"`, rows `role="option"` with `aria-selected`; the root is `aria-busy` while
  loading; the hint, empty and more lines are text; tests use `getByRole`/`getByLabelText`. ✔
- **IV. Clinical honesty**: the box shows what the consumer matched; it ranks nothing, decides
  nothing, and says "No patients match" rather than "no such patient". ✔
- **V. Simplicity**: no popover/dialog wrapper, no debounce, no fetching, no context;
  `matchPatients` is one function in the lib. ✔

Post-design re-check: unchanged. The inline variant's list visibility (hidden until a query
or loading) is the one behavioural difference between variants; it is a stated requirement
(FR-012) and recorded in `research.md`.

## Project Structure

```text
specs/014-patient-search/{spec,plan,research,data-model,quickstart,tasks}.md, contracts/
apps/www/src/components/ui/{command,dialog,input-group,input,textarea}.tsx  # added by the CLI
apps/www/package.json, package-lock.json              # + cmdk
apps/www/registry.json                                # + patient-search; medkit-utils description
apps/www/registry/medkit/lib/medkit.ts                # + matchPatients (+ tests in medkit.test.ts)
apps/www/registry/medkit/patient-search/
├── patient-search.tsx
└── patient-search.test.tsx
apps/www/src/demos/patient-search.tsx                 # directory, controlled search, dialog
apps/www/src/docs/registry.tsx                        # + manifest entry
packages/react/src/index.ts                           # + export
packages/react/package.json, tsdown.config.ts         # + cmdk dependency / external
.changeset/patient-search.md
README.md, ROADMAP.md
```

## Design

- Words (editable): `patientSearchText = { tooShort: (n) => \`Type at least ${n} characters\`,
  empty: 'No patients match', recent: 'Recent', more: (n) => \`${n} more, refine your search\`,
  loading: 'Searching' }`. `sexLabel` copied from patient-card's vocabulary (same words).
- `patientSearchVariants = cva('relative flex flex-col', { variant: { default: 'bg-card
text-card-foreground rounded-xl border shadow-sm', plain: 'bg-transparent p-0', inline:
'bg-transparent p-0' }, dense: { true, false } })` on the `Command` root, plus a
  `listLook: Record<Variant, string>` for the list container (inline: `absolute inset-x-0
top-full z-50 mt-1 rounded-xl border bg-popover shadow-md`).
- Query: `useState(defaultQuery)` as the fallback; `query ?? internal`; `onQueryChange` always
  called. `CommandInput value/onValueChange`, `placeholder`, `aria-label` via `Command label`.
- Derived: `q = query.trim()`, `tooShort = q.length < minLength`, `showRecent = q === '' &&
recent.length > 0`, `shown = results.slice(0, maxResults)`, `more = results.length -
shown.length`, `showList = variant !== 'inline' || q !== '' || loading`.
- List content, in priority: `loading` → skeleton rows (`loadingRows`, 3) in a `div` with
  `aria-busy` on the root; `showRecent` → `CommandGroup heading="Recent"` of rows; `tooShort`
  → hint text; `results.length === 0` → `CommandEmpty`; else a `CommandGroup` (value
  "results", no heading) of rows + more line.
- Row: `CommandItem value={id ?? mrn} onSelect={() => onSelect?.(patient)}` with
  `data-slot="patient-search-result"`; body = `renderResult?.(patient)` or the default:
  `Avatar` (not dense) · name (`Highlight`) · sex word + age (`text-muted-foreground`) ·
  MRN mono (`Highlight`) · DOB (not dense) · `Badge variant="outline"` status word.
- `Highlight({ text, query })`: `indexOf` on lowercase, splits into before/`<mark>`/after;
  `mark` classes `bg-primary/15 text-foreground rounded-xs`; off when `highlight={false}` or
  no query.
- Root: `data-slot="patient-search"`, `data-variant`, `data-dense`, `aria-busy`; `className`
  merged; rest props to `Command`.
- `matchPatients(patients, query, { minLength = 2 } = {})`: trimmed lowercase query; empty or
  too short → `[]`; MRN-prefix matches first (input order), then name/MRN substring matches
  (input order); new array.
- Demo: twelve fictional patients, `matchPatients` over them, `recent` = three ids, readout,
  `ToggleGroup` variant switch, `Toggle` dense, `Toggle` "Simulate loading", a `Dialog`
  button showing the plain variant inside `DialogContent` with an sr-only title.

## Complexity Tracking

None.
