import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { getComposedView } from '@/lib/compose'
import { ClaimCard } from '@/components/ClaimCard'
import { TaskCard } from '@/components/TaskCard'
import { CreateTaskForm } from '@/components/CreateTaskForm'

export default async function PortalPage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/api/auth/signin')

  const { claims, tasks } = await getComposedView()

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">Portal</h1>
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-white mb-4">Claims</h2>
        {claims.length === 0 ? (
          <p className="text-gray-400">No claims found.</p>
        ) : (
          <div className="grid gap-3">
            {claims.map(c => <ClaimCard key={c.claimId} claim={c} />)}
          </div>
        )}
      </section>
      <section>
        <h2 className="text-lg font-semibold text-white mb-4">Tasks</h2>
        <div className="mb-6">
          <CreateTaskForm />
        </div>
        {tasks.length === 0 ? (
          <p className="text-gray-400">No tasks found.</p>
        ) : (
          <div className="grid gap-3">
            {tasks.map(t => <TaskCard key={t.id} task={t} />)}
          </div>
        )}
      </section>
    </main>
  )
}
