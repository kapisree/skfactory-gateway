import { render, screen, act } from '@testing-library/react'
import { Dashboard } from '@/components/Dashboard'
import type { HealthResponse } from '@/lib/types'

const makeHealth = (): HealthResponse => ({
  services: {
    claims: { status: 'up', latencyMs: 100, totalClaims: 5, recentClaims: [], stale: false },
    tasks:  { status: 'up', latencyMs: 80,  totalTasks: 3,  recentTasks: [],  stale: false },
  },
  generatedAt: '2026-01-01T00:00:00.000Z',
})

beforeAll(() => {
  process.env.CLAIMS_API_URL = 'http://localhost:3001'
  process.env.TASK_API_URL = 'http://localhost:3002'
})

beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks() })

describe('Dashboard', () => {
  it('renders service names from initial data', () => {
    render(<Dashboard initial={makeHealth()} />)
    expect(screen.getByRole('heading', { name: /claims/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /tasks/i })).toBeInTheDocument()
  })

  it('renders generatedAt timestamp', () => {
    render(<Dashboard initial={makeHealth()} />)
    expect(screen.getByText(/2026-01-01/)).toBeInTheDocument()
  })

  it('polls /api/health every 30 seconds', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      json: async () => ({ ...makeHealth(), generatedAt: '2026-01-01T00:00:30.000Z' }),
    })
    vi.stubGlobal('fetch', fetchMock)

    render(<Dashboard initial={makeHealth()} />)
    expect(fetchMock).not.toHaveBeenCalled()

    await act(async () => { vi.advanceTimersByTime(30_000) })
    expect(fetchMock).toHaveBeenCalledWith('/api/health')
  })

  it('updates state with new data after poll', async () => {
    const updated = { ...makeHealth(), generatedAt: '2026-01-01T00:00:30.000Z' }
    const fetchMock = vi.fn().mockResolvedValue({
      json: async () => updated,
    })
    vi.stubGlobal('fetch', fetchMock)

    render(<Dashboard initial={makeHealth()} />)

    await act(async () => { vi.advanceTimersByTime(30_000) })
    expect(screen.getByText(/2026-01-01T00:00:30/)).toBeInTheDocument()
  })

  it('does not call fetch before 30 seconds', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      json: async () => makeHealth(),
    })
    vi.stubGlobal('fetch', fetchMock)

    render(<Dashboard initial={makeHealth()} />)

    await act(async () => { vi.advanceTimersByTime(29_999) })
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
