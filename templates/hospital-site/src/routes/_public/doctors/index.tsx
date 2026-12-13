import { createFileRoute } from '@tanstack/react-router'
import { DoctorsPage } from '@/feature/doctors/list'

export const Route = createFileRoute('/_public/doctors/')({ component: DoctorsPage })
