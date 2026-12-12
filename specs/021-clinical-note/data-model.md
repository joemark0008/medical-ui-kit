# Data model: Clinical Note

## `ClinicalNoteRecord` (medkit-utils)

| Field        | Type            | Notes                                                               |
| ------------ | --------------- | ------------------------------------------------------------------- |
| `id`         | `string?`       |                                                                     |
| `title`      | `string?`       | Defaults to the kind's word.                                        |
| `kind`       | `NoteKind?`     | progress, admission, discharge, consult, procedure, nursing, other. |
| `author`     | `string`        | Required.                                                           |
| `authorRole` | `string?`       |                                                                     |
| `authoredAt` | `DateInput`     | Required.                                                           |
| `status`     | `NoteStatus?`   | draft, signed, amended; nothing shown when omitted.                 |
| `signedAt`   | `DateInput?`    | "Signed <time>" with status signed.                                 |
| `cosigner`   | `string?`       | "Cosigned by <name> <time>".                                        |
| `cosignedAt` | `DateInput?`    |                                                                     |
| `amendedAt`  | `DateInput?`    | "Amended <time>" with status amended.                               |
| `sections`   | `NoteSection[]` | Required; `{ id?, heading, body }`.                                 |
| `tags`       | `string[]?`     | Outline badges.                                                     |

`soapSections({ subjective, objective, assessment, plan })` → the non-empty four, in order.
