import type { ClaimsHealth, TasksHealth } from '@/lib/types'

type Health = (ClaimsHealth | TasksHealth) & { stale?: boolean }

const STATUS_CLASS: Record<string, string> = {
  up: 'bg-green-500',
  degraded: 'bg-yellow-500',
  down: 'bg-red-500',
}

interface Props {
  name: string
  health: Health
}

function countLabel(h: Health): string {
  if ('totalClaims' in h) return `${h.totalClaims} claims`
  return `${(h as TasksHealth).totalTasks} tasks`
}

export function ServiceCard({ name, health }: Props) {
  return (
    <div className="rounded border border-gray-700 p-4 bg-gray-900">
      <div className="flex items-center gap-2 mb-2">
        <span
          className={`w-3 h-3 rounded-full ${STATUS_CLASS[health.status] ?? 'bg-gray-500'}${health.stale ? ' opacity-50' : ''}`}
        />
        <h2 className="font-semibold text-white">{name}</h2>
        {health.stale && <span className="text-xs text-gray-400">stale</span>}
      </div>
      <p className="text-sm text-gray-400">{health.latencyMs} ms</p>
      <p className="text-sm text-gray-400">{countLabel(health)}</p>
    </div>
  )
}
