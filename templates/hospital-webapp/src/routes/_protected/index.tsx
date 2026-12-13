import { createFileRoute } from '@tanstack/react-router'
import { WardOverviewPage } from '@/feature/wards/overview'

export const Route = createFileRoute('/_protected/')({ component: WardOverviewPage })
