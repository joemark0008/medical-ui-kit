# Data Model: Patient Card

## PatientCardPatient

| Field                 | Type                                                        | Notes                                       |
| --------------------- | ----------------------------------------------------------- | ------------------------------------------- |
| `id`                  | `string?`                                                   | Passed back through `onSelect`              |
| `name`                | `string`                                                    | Heading and `aria-label`                    |
| `mrn`                 | `string`                                                    | Shown verbatim, monospace                   |
| `dateOfBirth`         | `string \| Date`                                            | House format via `formatDate`; age computed |
| `sex`                 | `'female' \| 'male' \| 'other' \| 'unknown'?`               | Shown as a word; `unknown` → "Sex unknown"  |
| `photoUrl`            | `string?`                                                   | Avatar image, initials fallback             |
| `allergies`           | `string[]?`                                                 | `[]` = no known; omitted = no flag          |
| `codeStatus`          | `'full' \| 'dnr' \| 'dni' \| 'dnr-dni' \| 'comfort'?`       | Non-full = critical tone                    |
| `precautions`         | `('contact' \| 'droplet' \| 'airborne' \| 'protective')[]?` | Abnormal tone, one flag each                |
| `alerts`              | `string[]?`                                                 | Abnormal tone, source order                 |
| `primaryCareProvider` | `string?`                                                   | Facts list                                  |
| `payer`               | `string?`                                                   | Facts list                                  |
| `contact`             | `{ phone?: string; email?: string }?`                       | Facts list, only present keys               |

## Derived values

- `age`: `formatAge(dateOfBirth, now)`; invalid dates render the raw text and no age.
- Allergy summary: `allergies.slice(0, maxAllergies)` joined with ", " plus `+N` when longer.
- Flag row present iff `allergies !== undefined || codeStatus || precautions?.length ||
alerts?.length`.
- Facts section present iff not `dense` and any of `primaryCareProvider`, `payer`,
  `contact.phone`, `contact.email`.

## Vocabularies (editable tables at the top of the file)

- `codeStatusLabel`: full → "Full code", dnr → "DNR", dni → "DNI", dnr-dni → "DNR/DNI",
  comfort → "Comfort care".
- `precautionLabel`: contact → "Contact precautions", droplet → "Droplet precautions",
  airborne → "Airborne precautions", protective → "Protective isolation".
- `sexLabel`: female → "Female", male → "Male", other → "Other", unknown → "Sex unknown".
