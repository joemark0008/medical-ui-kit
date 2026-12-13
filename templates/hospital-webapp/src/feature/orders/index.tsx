import { useEffect, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { AppLayout } from '@/layout/AppLayout'
import { OrderList } from '@/components/order-list'
import { PageLoading } from '@/components/page-state'
import { Button } from '@/components/ui/button'
import type { Order } from '@/lib/medkit'
import { listOrders } from '@/feature/orders/operations'
import { listPatients, type Inpatient } from '@/feature/patients/operations'

export function OrdersPage() {
  const navigate = useNavigate()
  const [groups, setGroups] = useState<{ patient: Inpatient; orders: Order[] }[] | null>(null)
  useEffect(() => {
    void Promise.all([listOrders(), listPatients()]).then(([orders, patients]) => {
      setGroups(
        patients
          .map((patient) => ({ patient, orders: orders.filter((o) => o.patientId === patient.id) }))
          .filter((g) => g.orders.length > 0),
      )
    })
  }, [])
  return (
    <AppLayout title="Orders">
      {groups ? (
        <div className="grid gap-6 md:grid-cols-2">
          {groups.map(({ patient, orders }) => (
            <OrderList
              key={patient.id}
              orders={orders}
              groupBy="status"
              timeZone="Asia/Manila"
              title={`${patient.name} · ${patient.bed}`}
              actions={
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => navigate({ to: '/patients/$id', params: { id: patient.id } })}
                >
                  Chart
                </Button>
              }
            />
          ))}
        </div>
      ) : (
        <PageLoading />
      )}
    </AppLayout>
  )
}
