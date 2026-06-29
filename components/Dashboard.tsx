'use client'

import { useEffect, useState } from 'react'
import type { HealthResponse } from '@/lib/types'
import { ServiceCard } from '@/components/ServiceCard'

interface DashboardProps {
  initial: HealthResponse
}

export function Dashboard({ initial }: DashboardProps) {
  const [data, setData] = useState<HealthResponse>(initial)

  useEffect(() => {
    const id = setInterval(async () => {
      try {
        const res = await fetch('/api/health')
        const json: HealthResponse = await res.json()
        setData(json)
      } catch {
        // keep current data on error
      }
    }, 30_000)

    return () => clearInterval(id)
  }, [])

  return (
    <div>
      <ServiceCard name="claims" health={data.services.claims} />
      <ServiceCard name="tasks" health={data.services.tasks} />
      <p>{data.generatedAt}</p>
    </div>
  )
}
