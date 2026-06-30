import { describe, it, expect, vi, beforeAll } from 'vitest'

beforeAll(() => {
  process.env.CLAIMS_API_URL = 'https://claims.test'
  process.env.TASK_API_URL = 'https://tasks.test'
})

describe('getComposedView', () => {
  it('combines claims and tasks into a single response', async () => {
    const mockFetch = vi.fn()
    vi.stubGlobal('fetch', mockFetch)
    mockFetch
      .mockResolvedValueOnce({ ok: true, json: async () => [{ claimId: 'C1', status: 'Approved', lastUpdated: '2026-01-01' }] })
      .mockResolvedValueOnce({ ok: true, json: async () => [{ id: 'T1', title: 'Task 1', description: null, isComplete: false, createdAt: '2026-01-01' }] })

    const { getComposedView } = await import('@/lib/compose')
    const result = await getComposedView()
    expect(result.claims).toHaveLength(1)
    expect(result.tasks).toHaveLength(1)
    expect(result.claims[0].claimId).toBe('C1')
    expect(result.tasks[0].title).toBe('Task 1')
  })
})
