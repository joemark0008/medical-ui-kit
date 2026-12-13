import { createFileRoute } from '@tanstack/react-router'
import { EmergencyPage } from '@/feature/emergency'

export const Route = createFileRoute('/_public/emergency')({ component: EmergencyPage })
