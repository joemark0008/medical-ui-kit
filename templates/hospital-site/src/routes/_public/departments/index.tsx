import { createFileRoute } from '@tanstack/react-router'
import { DepartmentsPage } from '@/feature/departments/list'

export const Route = createFileRoute('/_public/departments/')({ component: DepartmentsPage })
