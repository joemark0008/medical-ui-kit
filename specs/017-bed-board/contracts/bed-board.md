# Contract: `@medkit/bed-board`

```ts
export function BedBoard(props: BedBoardProps): JSX.Element
export function BedTile(props: BedTileProps): JSX.Element
export const bedBoardVariants // variant: default | plain | outline; dense
export type BedBoardVariant
export const bedStatusIcon, bedStatusTone, bedSexLetter
export function summarizeBedsLine(beds: Bed[]): string
export type BedBoardProps = Omit<ComponentProps<'div'>, 'title' | 'onSelect'> & {
  beds: Bed[]; bays?: readonly string[]; now?: Date; onSelect?: (bed: Bed) => void
  title?: ReactNode; actions?: ReactNode; loading?: boolean; loadingTiles?: number
  variant?: BedBoardVariant; dense?: boolean
}
```

Root: `div[role=region][aria-labelledby=title][data-slot=bed-board][data-variant][data-dense]`.
Groups: `section[data-slot=bed-bay] > h4 + ul[aria-labelledby=heading]`; beds without a bay:
`ul[aria-labelledby=title]`. Tiles: `li[data-slot=bed-tile][data-status]`, body a `button` when
`onSelect`. Registry: `registryDependencies: ["badge", "card", "skeleton",
"@medkit/triage-badge", "@medkit/medkit-utils", "@medkit/medkit-theme"]`, `categories:
["workflow"]`.
