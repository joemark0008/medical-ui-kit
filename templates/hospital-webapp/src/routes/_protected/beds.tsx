import { createFileRoute } from '@tanstack/react-router'
import { BedsPage } from '@/feature/wards/beds'

export const Route = createFileRoute('/_protected/beds')({ component: BedsPage })
