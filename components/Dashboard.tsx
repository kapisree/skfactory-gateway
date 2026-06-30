'use client'

import { useEffect, useState } from 'react'
import type { HealthResponse } from '@/lib/types'
import { ServiceCard } from '@/components/ServiceCard'
import { RecentItems } from '@/components/RecentItems'

interface DashboardProps {
  initial: HealthResponse
}

export function Dashboard({ initial }: DashboardProps) {
  const [data, setData] = useState<HealthResponse>(initial)
  const [stale, setStale] = useState(false)

  useEffect(() => {
    const id = setInterval(async () => {
      try {
        const res = await fetch('/api/health')
        if (res.ok) {
          setData(await res.json())
          setStale(false)
        } else {
          setStale(true)
        }
      } catch {
        setStale(true)
      }
    }, 30_000)

    return () => clearInterval(id)
  }, [])

  return (
    <div>
      <ServiceCard name="ClaimsApi" health={{ ...data.services.claims, stale: stale || !!data.services.claims.stale }} />
      <RecentItems label="claims" items={data.services.claims.recentClaims} />

      <ServiceCard name="TaskApi" health={{ ...data.services.tasks, stale: stale || !!data.services.tasks.stale }} />
      <RecentItems label="tasks" items={data.services.tasks.recentTasks} />

      <p className="text-sm text-gray-400">
        Last updated: {new Date(data.generatedAt).toLocaleTimeString()} — refreshes every 30 s
      </p>
    </div>
  )
}
