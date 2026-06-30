import { getServerSession } from 'next-auth'
import { redirect, notFound } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { fetchWithTimeout, BACKEND_URLS } from '@/lib/backend'
import { TaskCard } from '@/components/TaskCard'
import type { Task } from '@/lib/types'

export default async function TaskDetailPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/api/auth/signin')

  let task: Task | null = null
  try {
    const res = await fetchWithTimeout(`${BACKEND_URLS.tasks}/tasks/${params.id}`)
    if (res.ok) task = await res.json()
  } catch { /* fall through to notFound */ }
  if (!task) notFound()

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">Task Detail</h1>
      <TaskCard task={task} />
    </main>
  )
}
