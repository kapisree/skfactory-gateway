import { getHealthResponse } from '@/lib/health'
import { Dashboard } from '@/components/Dashboard'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const initial = await getHealthResponse()
  return (
    <main>
      <h1>Gateway Dashboard</h1>
      <Dashboard initial={initial} />
    </main>
  )
}
