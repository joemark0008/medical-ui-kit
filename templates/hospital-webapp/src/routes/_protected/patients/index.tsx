import { createFileRoute } from '@tanstack/react-router'
import { PatientListPage } from '@/feature/patients/list'

export const Route = createFileRoute('/_protected/patients/')({ component: PatientListPage })
