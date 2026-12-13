# Data model

## ThemePreference

| Field        | Type                            | Notes                                                      |
| ------------ | ------------------------------- | ---------------------------------------------------------- |
| `preference` | `'light' \| 'dark' \| 'system'` | Stored in `localStorage['medkit-theme']`; default `system` |
| `resolved`   | `'light' \| 'dark'`             | `preference` unless `system`, then the OS value            |

Transitions: any → any via the toggle. `system` re-resolves on OS change; `light`/`dark` do
not. Invalid or missing storage → `system`.

## TokenRow (docs only)

| Field   | Type                    | Source                        |
| ------- | ----------------------- | ----------------------------- |
| `name`  | `string` (without `--`) | parsed from `tokens.css`      |
| `light` | `string` (CSS colour)   | `:root` block                 |
| `dark`  | `string` (CSS colour)   | `.dark` block                 |
| `layer` | `'base' \| 'status'`    | `medkit-*` names are `status` |
| `role`  | `string`                | role map in the Theming page  |

A token with no dark value is a bug: the parser test fails on it.
