import { useEffect, useState } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { demoNow, listBeds, listWards } from '@/api'
import { AppFrame } from '@/components/app-frame'
import { BedBoard } from '@/components/bed-board'
import { PageLoading } from '@/components/page-state'
import type { Bed } from '@/lib/medkit'
import type { Ward } from '@/data/patients'

export const Route = createFileRoute('/_app/beds')({ component: BedsPage })

function BedsPage() {
  const navigate = useNavigate()
  const [boards, setBoards] = useState<{ ward: Ward; beds: Bed[] }[] | null>(null)
  useEffect(() => {
    void listWards()
      .then((wards) =>
        Promise.all(wards.map(async (ward) => ({ ward, beds: await listBeds(ward.id) }))),
      )
      .then(setBoards)
  }, [])
  return (
    <AppFrame title="Bed board" crumbs={[{ label: 'Wards', href: '/' }, { label: 'Bed board' }]}>
      {boards ? (
        <div className="grid gap-6">
          {boards.map(({ ward, beds }) => (
            <BedBoard
              key={ward.id}
              beds={beds}
              bays={ward.bays}
              now={demoNow}
              title={ward.name}
              dense
              onSelect={(bed) => {
                const id = (bed.patient as { id?: string } | undefined)?.id
                if (id) void navigate({ to: '/patients/$id', params: { id } })
              }}
            />
          ))}
        </div>
      ) : (
        <PageLoading />
      )}
    </AppFrame>
  )
}
