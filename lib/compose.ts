import { fetchWithTimeout, BACKEND_URLS } from '@/lib/backend'
import type { Claim, Task } from '@/lib/types'

export interface ComposedView {
  claims: Claim[]
  tasks: Task[]
}

export async function getComposedView(): Promise<ComposedView> {
  const [claimsRes, tasksRes] = await Promise.all([
    fetchWithTimeout(`${BACKEND_URLS.claims}/claims`, { method: 'GET' }),
    fetchWithTimeout(`${BACKEND_URLS.tasks}/tasks`, { method: 'GET' }),
  ])
  const claims: Claim[] = claimsRes.ok ? await claimsRes.json() : []
  const tasks: Task[] = tasksRes.ok ? await tasksRes.json() : []
  return { claims, tasks }
}

export interface ClaimWithTasks {
  claim: Claim
  tasks: Task[]
}

export async function getClaimWithTasks(claimId: string): Promise<ClaimWithTasks | null> {
  const [claimRes, tasksRes] = await Promise.all([
    fetchWithTimeout(`${BACKEND_URLS.claims}/claims/${claimId}`),
    fetchWithTimeout(`${BACKEND_URLS.tasks}/tasks`),
  ])
  if (!claimRes.ok) return null
  const claim: Claim = await claimRes.json()
  const allTasks: Task[] = tasksRes.ok ? await tasksRes.json() : []
  const tasks = allTasks.filter((t) => t.description?.includes(claimId) ?? false)
  return { claim, tasks }
}
