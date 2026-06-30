'use client'
import type { Task } from '@/lib/types'

interface Props {
  task: Task
  onComplete?: (id: string) => void
  onDelete?: (id: string) => void
}

export function TaskCard({ task, onComplete, onDelete }: Props) {
  return (
    <div className="rounded border border-gray-700 p-4 bg-gray-900 flex justify-between items-start">
      <div>
        <p className={`font-semibold ${task.isComplete ? 'line-through text-gray-500' : 'text-white'}`}>
          {task.title}
        </p>
        {task.description && <p className="text-xs text-gray-400 mt-1">{task.description}</p>}
        <p className="text-xs text-gray-500 mt-1">{task.isComplete ? '✓ Complete' : 'Pending'}</p>
      </div>
      <div className="flex gap-2 ml-4">
        {!task.isComplete && onComplete && (
          <button
            onClick={() => onComplete(task.id)}
            className="text-xs bg-green-700 hover:bg-green-600 text-white px-2 py-1 rounded"
          >
            Complete
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(task.id)}
            className="text-xs bg-red-700 hover:bg-red-600 text-white px-2 py-1 rounded"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  )
}
