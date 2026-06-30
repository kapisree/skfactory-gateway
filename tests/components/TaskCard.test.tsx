import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { TaskCard } from '@/components/TaskCard'
import type { Task } from '@/lib/types'

const task: Task = {
  id: 'T1',
  title: 'Test Task',
  description: null,
  isComplete: false,
  createdAt: '2026-01-01',
}

describe('TaskCard', () => {
  it('renders task title', () => {
    render(<TaskCard task={task} />)
    expect(screen.getByText('Test Task')).toBeInTheDocument()
  })

  it('shows Pending when not complete', () => {
    render(<TaskCard task={task} />)
    expect(screen.getByText(/pending/i)).toBeInTheDocument()
  })

  it('shows complete indicator when isComplete is true', () => {
    render(<TaskCard task={{ ...task, isComplete: true }} />)
    expect(screen.getByText(/complete/i)).toBeInTheDocument()
  })
})
