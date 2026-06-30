'use client'
import { useState, useEffect, useCallback } from 'react'
import { TaskCard } from '@/components/TaskCard'
import { CreateTaskForm } from '@/components/CreateTaskForm'
import type { Task } from '@/lib/types'

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([])

  const loadTasks = useCallback(() => {
    fetch('/api/tasks').then((r) => r.json()).then(setTasks).catch(() => {})
  }, [])

  useEffect(() => { loadTasks() }, [loadTasks])

  async function handleComplete(id: string) {
    const res = await fetch(`/api/tasks/${id}/complete`, { method: 'POST' })
    if (res.ok) {
      const updated: Task = await res.json()
      setTasks((prev) => prev.map((t) => t.id === id ? updated : t))
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/tasks/${id}`, { method: 'DELETE' })
    if (res.ok) setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">Tasks</h1>
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-white mb-3">New Task</h2>
        <CreateTaskForm onCreated={loadTasks} />
      </div>
      <div className="grid gap-3">
        {tasks.map((t) => (
          <TaskCard key={t.id} task={t} onComplete={handleComplete} onDelete={handleDelete} />
        ))}
      </div>
    </main>
  )
}
