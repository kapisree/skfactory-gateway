import { fetchWithTimeout, BACKEND_URLS } from '@/lib/backend'
import type { ClaimsHealth, TasksHealth, HealthResponse, Claim, Task } from '@/lib/types'

const DOWN_CLAIMS: ClaimsHealth = { status: 'down', latencyMs: 0, totalClaims: 0, recentClaims: [], stale: true }
const DOWN_TASKS: TasksHealth = { status: 'down', latencyMs: 0, totalTasks: 0, recentTasks: [], stale: true }

async function getClaimsHealth(): Promise<ClaimsHealth> {
  const start = Date.now()
  try {
    const res = await fetchWithTimeout(`${BACKEND_URLS.claims}/claims`)
    const latencyMs = Date.now() - start
    if (!res.ok) {
      return { status: 'degraded', latencyMs, totalClaims: 0, recentClaims: [], stale: true }
    }
    const claims: Claim[] = await res.json()
    const status = latencyMs < 1000 ? 'up' : 'degraded'
    return {
      status,
      latencyMs,
      totalClaims: claims.length,
      recentClaims: claims.slice(0, 5),
    }
  } catch {
    return { status: 'down', latencyMs: Date.now() - start, totalClaims: 0, recentClaims: [], stale: true }
  }
}

async function getTasksHealth(): Promise<TasksHealth> {
  const start = Date.now()
  try {
    const res = await fetchWithTimeout(`${BACKEND_URLS.tasks}/tasks`)
    const latencyMs = Date.now() - start
    if (!res.ok) {
      return { status: 'degraded', latencyMs, totalTasks: 0, recentTasks: [], stale: true }
    }
    const tasks: Task[] = await res.json()
    const status = latencyMs < 1000 ? 'up' : 'degraded'
    return {
      status,
      latencyMs,
      totalTasks: tasks.length,
      recentTasks: tasks.slice(0, 5),
    }
  } catch {
    return { status: 'down', latencyMs: Date.now() - start, totalTasks: 0, recentTasks: [], stale: true }
  }
}

export async function getHealthResponse(): Promise<HealthResponse> {
  const [claimsResult, tasksResult] = await Promise.allSettled([
    getClaimsHealth(),
    getTasksHealth(),
  ])

  return {
    services: {
      claims: claimsResult.status === 'fulfilled' ? claimsResult.value : DOWN_CLAIMS,
      tasks: tasksResult.status === 'fulfilled' ? tasksResult.value : DOWN_TASKS,
    },
    generatedAt: new Date().toISOString(),
  }
}
