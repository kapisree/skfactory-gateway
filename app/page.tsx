import { getHealthResponse } from '@/lib/health'
import { Dashboard } from '@/components/Dashboard'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function Home() {
  let data
  try {
    data = await getHealthResponse()
  } catch {
    data = {
      services: {
        claims: { status: 'down' as const, latencyMs: 0, totalClaims: 0, recentClaims: [] },
        tasks:  { status: 'down' as const, latencyMs: 0, totalTasks: 0,  recentTasks: [] },
      },
      generatedAt: new Date().toISOString(),
    }
  }
  return (
    <>
      <nav className="flex gap-4 p-4 border-b border-gray-800 bg-gray-950">
        <Link href="/portal" className="text-sm text-blue-400 hover:text-blue-300">Portal</Link>
        <Link href="/claims" className="text-sm text-blue-400 hover:text-blue-300">Claims</Link>
        <Link href="/tasks"  className="text-sm text-blue-400 hover:text-blue-300">Tasks</Link>
      </nav>
      <main>
        <Dashboard initial={data} />
      </main>
    </>
  )
}
