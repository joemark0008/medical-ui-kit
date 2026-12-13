import { createFileRoute } from '@tanstack/react-router'
import { EmergencyPage } from '@/feature/emergency'

export const Route = createFileRoute('/_protected/emergency')({ component: EmergencyPage })
