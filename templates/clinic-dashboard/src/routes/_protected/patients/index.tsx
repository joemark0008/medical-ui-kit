import { createFileRoute } from '@tanstack/react-router'
import { PatientsPage } from '@/feature/patients/list'

export const Route = createFileRoute('/_protected/patients/')({ component: PatientsPage })
