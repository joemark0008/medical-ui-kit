import { createFileRoute } from '@tanstack/react-router'
import { VisitorsPage } from '@/feature/patients-visitors'

export const Route = createFileRoute('/_public/patients-visitors')({ component: VisitorsPage })
