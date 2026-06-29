import type { Claim, Task } from '@/lib/types'

interface Props {
  label: string
  items: Claim[] | Task[]
}

function isClaim(item: Claim | Task): item is Claim {
  return 'claimId' in item
}

export function RecentItems({ label, items }: Props) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-400 mb-2">Recent {label}</h3>
      {items.length === 0 ? (
        <p className="text-xs text-gray-500">none</p>
      ) : (
        <ul className="space-y-1">
          {items.map((item) =>
            isClaim(item) ? (
              <li key={item.claimId} className="text-xs text-gray-300 bg-gray-800 rounded px-2 py-1">
                {item.claimId.slice(0, 8)} &mdash; {item.status}
              </li>
            ) : (
              <li key={item.id} className="text-xs text-gray-300 bg-gray-800 rounded px-2 py-1">
                {item.title} {item.isComplete ? '✓' : ''}
              </li>
            )
          )}
        </ul>
      )}
    </div>
  )
}
