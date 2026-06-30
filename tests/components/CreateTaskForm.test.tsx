import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CreateTaskForm } from '@/components/CreateTaskForm'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('CreateTaskForm', () => {
  it('renders title input, description textarea, and submit button', () => {
    render(<CreateTaskForm />)
    expect(screen.getByPlaceholderText(/task title/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/description/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /create task/i })).toBeInTheDocument()
  })

  it('calls fetch POST to /api/tasks on submit with title', async () => {
    const user = userEvent.setup()
    const mockFetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({}) })
    vi.stubGlobal('fetch', mockFetch)

    render(<CreateTaskForm />)

    await user.type(screen.getByPlaceholderText(/task title/i), 'New Task')
    await user.click(screen.getByRole('button', { name: /create task/i }))

    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalledWith(
        '/api/tasks',
        expect.objectContaining({ method: 'POST' })
      )
    })
  })
})
