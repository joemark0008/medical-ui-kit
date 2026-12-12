# Contract: `@medkit/order-list`

```ts
export function OrderList(props: OrderListProps): JSX.Element
export function OrderItem(props: OrderItemProps): JSX.Element
export const orderListVariants // variant: default | plain | outline; dense
export type OrderListVariant
export const orderKindIcon, orderPriorityTone, orderStatusTone
export function summarizeOrdersLine(orders: Order[]): string
export type OrderListProps = Omit<ComponentProps<'div'>, 'title' | 'onSelect'> & {
  orders: Order[]; groupBy?: 'kind' | 'status' | 'none'; timeZone?: string; max?: number
  onSelect?: (order: Order) => void
  title?: ReactNode; actions?: ReactNode; loading?: boolean; loadingRows?: number
  variant?: OrderListVariant; dense?: boolean
}
```

Root `div[role=region][aria-labelledby][data-slot=order-list][data-variant][data-dense]`;
groups `section[data-slot=order-group][data-group] > h4 + ul[aria-labelledby]`; rows
`li[data-slot=order-item][data-kind][data-status][data-priority]`, body a `button` when
`onSelect`. Registry: `registryDependencies: ["badge", "button", "card", "skeleton",
"@medkit/medkit-utils", "@medkit/medkit-theme"]`, `categories: ["clinical"]`.
