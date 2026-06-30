'use client'
import { useState } from 'react'

export function CreateTaskForm({ onCreated }: { onCreated?: () => void }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description: description || null }),
    })
    if (!res.ok) {
      setError('Failed to create task. Please try again.')
      return
    }
    setTitle('')
    setDescription('')
    onCreated?.()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Task title"
        required
        className="w-full bg-gray-800 text-white border border-gray-600 rounded px-3 py-2 text-sm"
      />
      <textarea
        value={description}
        onChange={e => setDescription(e.target.value)}
        placeholder="Description (optional)"
        className="w-full bg-gray-800 text-white border border-gray-600 rounded px-3 py-2 text-sm"
      />
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded text-sm"
      >
        Create Task
      </button>
      {error && <p role="alert">{error}</p>}
    </form>
  )
}
