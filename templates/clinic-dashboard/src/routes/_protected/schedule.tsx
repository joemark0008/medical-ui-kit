import { createFileRoute } from '@tanstack/react-router'
import { SchedulePage } from '@/feature/schedule'

export const Route = createFileRoute('/_protected/schedule')({ component: SchedulePage })
