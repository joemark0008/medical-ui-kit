# Contract: `VitalsCardList`

```ts
export const vitalsCardListVariants // cva: variant 'default' | 'flush', dense boolean
export interface VitalsCardListProps
  extends Omit<ComponentProps<typeof Card>, 'title'>, VariantProps<typeof vitalsCardListVariants> {
  vitals: VitalReading[]
  title?: ReactNode // 'Vital signs'
  takenAt?: string | Date
  actions?: ReactNode
  definitions?: Partial<Record<string, Partial<VitalDefinition>>>
  loading?: boolean
  loadingTiles?: number // skeleton rows, default 6 (same name as VitalsCard for drop-in swap)
  emptyMessage?: ReactNode // 'No vitals recorded'
  timeZone?: string
  dense?: boolean
}
export function VitalsCardList(props: VitalsCardListProps): JSX.Element
export function VitalRow(props: { reading; definition?; timeZone?; dense? } & ComponentProps<'div'>)
```

DOM: root `data-slot="vitals-card-list"`, `data-variant`, `data-dense`, `aria-busy` when loading;
`<dl>` of rows `data-slot="vital-row"` with `data-status`; `dt` = label; status word `data-slot="vital-status"`.
