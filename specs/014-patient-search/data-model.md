# Data Model: Patient Search

## Patient (unchanged, from `medkit-utils`)

| Field         | Type             | Used as                                      |
| ------------- | ---------------- | -------------------------------------------- |
| `id`          | `string?`        | Row key and cmdk value; falls back to MRN    |
| `name`        | `string`         | Row title, highlighted                       |
| `mrn`         | `string`         | Mono, highlighted                            |
| `dateOfBirth` | `string \| Date` | Age (sex word + age) and DOB line            |
| `sex`         | `PatientSex?`    | Word via `sexLabel`                          |
| `photoUrl`    | `string?`        | Avatar image, initials fallback              |
| `status`      | `PatientStatus?` | Word via `patientStatusLabel`, outline badge |

## Props → derived state

| Input                       | Derived                                                                                |
| --------------------------- | -------------------------------------------------------------------------------------- |
| `query` / `defaultQuery`    | `q = (query ?? internal).trim()`                                                       |
| `minLength` (2)             | `tooShort = q.length < max(0, minLength)`                                              |
| `recent`                    | `showRecent = q === '' && recent.length > 0`                                           |
| `results`, `maxResults` (8) | `shown = results.slice(0, max(0, maxResults))`, `more = results.length - shown.length` |
| `loading`                   | skeleton rows, `aria-busy`, hides hint and empty                                       |
| `variant`                   | `showList = variant !== 'inline' \|\| q !== '' \|\| loading`                           |

State priority inside the list: loading → recent → too short → empty → results (+ more line).

## `matchPatients(patients, query, options?)`

- `options.minLength` default 2. `q = query.trim().toLowerCase()`; `q === ''` or shorter than
  `minLength` → `[]`.
- Bucket A: `mrn.toLowerCase().startsWith(q)`; bucket B: not in A and (`name` or `mrn`
  lowercase `includes(q)`). Result = A then B, each in input order. New array.

## Words (editable table `patientSearchText`)

- `tooShort(n)` → "Type at least N characters" ("Type at least 1 character" when N is 1)
- `empty` → "No patients match"
- `recent` → "Recent"
- `more(n)` → "N more, refine your search"
- `loading` → "Searching" (visually hidden status text)
