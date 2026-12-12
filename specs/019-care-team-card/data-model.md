# Data model: Care Team Card

## `CareTeamMember` (medkit-utils)

| Field       | Type               | Notes                              |
| ----------- | ------------------ | ---------------------------------- |
| `id`        | `string?`          | Key and selection identity.        |
| `name`      | `string`           | Required.                          |
| `role`      | `string`           | Required, verbatim.                |
| `specialty` | `string?`          | After the role.                    |
| `service`   | `string?`          | Team, service or ward.             |
| `primary`   | `boolean?`         | Word "Primary"; listed first.      |
| `onCall`    | `boolean?`         | Word "On call" in the normal tone. |
| `contact`   | `CareTeamContact?` | `{ phone?, pager?, email? }`.      |
| `since`     | `DateInput?`       | "Since 9 Dec 2026".                |
| `photoUrl`  | `string?`          | Avatar image; initials otherwise.  |

`sortCareTeam(members)`: primary first, stable.
