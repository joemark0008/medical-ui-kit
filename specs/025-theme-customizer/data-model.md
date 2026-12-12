# Data model

## Design

| Field     | Type                           | Default  | Notes                      |
| --------- | ------------------------------ | -------- | -------------------------- |
| `preset`  | `PresetName`                   | `teal`   | starting palette           |
| `primary` | `#rrggbb` (lowercase)          | preset's | invalid → preset's primary |
| `radius`  | `'tight' \| 'soft' \| 'round'` | `tight`  |                            |
| `sans`    | `'plex' \| 'system'`           | `plex`   |                            |
| `mono`    | `'plex' \| 'system'`           | `plex`   |                            |

URL form: same keys, `primary` without `#`. Unknown or missing → default.

## DerivedTheme

`{ light: Record<string,string>, dark: Record<string,string> }` with every base token (preset
values with the derived ones replaced). Never contains `medkit-*` keys.

## StoredCustom (`localStorage['medkit-custom']`)

`{ design: Design, css: string }` where `css` = `designCss(design, 'site')`. Read with
defaults for missing fields; unparsable → ignored (treated as absent and preset falls back to
`teal` if `medkit-preset` is `custom` without a valid design).
