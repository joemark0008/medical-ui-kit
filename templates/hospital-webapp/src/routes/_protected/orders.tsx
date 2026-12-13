import { createFileRoute } from '@tanstack/react-router'
import { OrdersPage } from '@/feature/orders'

export const Route = createFileRoute('/_protected/orders')({ component: OrdersPage })
