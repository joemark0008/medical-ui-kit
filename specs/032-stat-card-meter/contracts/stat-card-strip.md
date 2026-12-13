# Contracts

```ts
// medkit-utils
interface Stat {
  /* existing */ max?: number
  target?: number
}
function statMeter(
  stat: Stat,
): { min: 0; max: number; value: number; target?: number; text: string } | null

// stat-card (additions)
export function StatMeter(props: { stat: Stat; className?: string }): JSX.Element | null
export function StatDelta(props: { stat: Stat }): JSX.Element | null
export function StatToneWord(props: { tone: StatTone }): JSX.Element | null

// stat-card-strip
export const statCardStripVariants // variant 'default' | 'plain', dense
export interface StatCardStripProps extends ComponentProps<typeof Card> {
  stats: Stat[]
  label?: string
  selectedId?: string
  onSelect?: (stat: Stat) => void
  loading?: boolean
  loadingStats?: number
  emptyMessage?: ReactNode
  variant?: 'default' | 'plain'
  dense?: boolean
}
```
