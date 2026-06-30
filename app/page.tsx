import { getHealthResponse } from '@/lib/health'
import { Dashboard } from '@/components/Dashboard'
import type { HealthResponse } from '@/lib/types'

export const dynamic = 'force-dynamic'

export default async function Home() {
  let initial: HealthResponse
  try {
    initial = await getHealthResponse()
  } catch {
    const down = { status: 'down' as const, latencyMs: 0, stale: true }
    initial = {
      services: {
        claims: { ...down, totalClaims: 0, recentClaims: [] },
        tasks:  { ...down, totalTasks: 0,  recentTasks: [] },
      },
      generatedAt: new Date().toISOString(),
    }
  }
  return (
    <main>
      <h1>Gateway Dashboard</h1>
      <Dashboard initial={initial} />
    </main>
  )
}
