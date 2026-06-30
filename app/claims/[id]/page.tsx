import { getServerSession } from 'next-auth'
import { redirect, notFound } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { getClaimWithTasks } from '@/lib/compose'
import { ClaimCard } from '@/components/ClaimCard'
import { TaskCard } from '@/components/TaskCard'

export default async function ClaimDetailPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/api/auth/signin')

  const result = await getClaimWithTasks(params.id)
  if (!result) notFound()

  const { claim, tasks } = result

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">Claim Detail</h1>
      <ClaimCard claim={claim} />
      <h2 className="text-lg font-semibold text-white mt-8 mb-4">Linked Tasks ({tasks.length})</h2>
      {tasks.length === 0 ? (
        <p className="text-gray-400">No tasks linked to this claim.</p>
      ) : (
        <div className="grid gap-3">
          {tasks.map((t) => (
            <TaskCard key={t.id} task={t} />
          ))}
        </div>
      )}
    </main>
  )
}
