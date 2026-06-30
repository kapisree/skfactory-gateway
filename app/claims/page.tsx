import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { fetchWithTimeout, BACKEND_URLS } from '@/lib/backend'
import { ClaimCard } from '@/components/ClaimCard'
import type { Claim } from '@/lib/types'

export default async function ClaimsPage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/api/auth/signin')

  let claims: Claim[] = []
  try {
    const res = await fetchWithTimeout(`${BACKEND_URLS.claims}/claims`)
    if (res.ok) claims = await res.json()
  } catch { /* show empty state */ }

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">Claims</h1>
      {claims.length === 0 ? (
        <p className="text-gray-400">No claims found.</p>
      ) : (
        <div className="grid gap-3">
          {claims.map((c) => (
            <ClaimCard key={c.claimId} claim={c} />
          ))}
        </div>
      )}
    </main>
  )
}
