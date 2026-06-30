import type { Claim } from '@/lib/types'

const STATUS_COLOUR: Record<Claim['status'], string> = {
  Submitted:   'text-blue-400',
  UnderReview: 'text-yellow-400',
  Approved:    'text-green-400',
  Denied:      'text-red-400',
  Paid:        'text-purple-400',
}

export function ClaimCard({ claim }: { claim: Claim }) {
  return (
    <div className="rounded border border-gray-700 p-4 bg-gray-900">
      <p className="text-xs text-gray-500 font-mono">{claim.claimId}</p>
      <p className={`font-semibold mt-1 ${STATUS_COLOUR[claim.status]}`}>{claim.status}</p>
      <p className="text-xs text-gray-400 mt-1">
        Updated: {new Date(claim.lastUpdated).toLocaleDateString()}
      </p>
    </div>
  )
}
