import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

beforeEach(() => {
  process.env.CLAIMS_API_URL = 'https://claims.example.com'
  process.env.TASK_API_URL = 'https://tasks.example.com'
  vi.resetModules()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('getHealthResponse', () => {
  it('returns up status with counts when both backends respond', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify([
        { claimId: 'a', status: 'Approved', lastUpdated: '' },
        { claimId: 'b', status: 'Denied', lastUpdated: '' },
      ]), { status: 200, headers: { 'content-type': 'application/json' } }))
      .mockResolvedValueOnce(new Response(JSON.stringify([
        { id: '1', title: 'Task 1', description: null, isComplete: false, createdAt: '' },
      ]), { status: 200, headers: { 'content-type': 'application/json' } }))
    )
    const { getHealthResponse } = await import('@/lib/health')
    const result = await getHealthResponse()
    expect(result.services.claims.status).toBe('up')
    expect(result.services.claims.totalClaims).toBe(2)
    expect(result.services.claims.recentClaims).toHaveLength(2)
    expect(result.services.tasks.status).toBe('up')
    expect(result.services.tasks.totalTasks).toBe(1)
  })

  it('marks a service down when its fetch throws', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockRejectedValueOnce(new Error('network error'))
      .mockResolvedValueOnce(new Response(JSON.stringify([]), {
        status: 200, headers: { 'content-type': 'application/json' },
      }))
    )
    const { getHealthResponse } = await import('@/lib/health')
    const result = await getHealthResponse()
    expect(result.services.claims.status).toBe('down')
    expect(result.services.claims.stale).toBe(true)
    expect(result.services.tasks.status).toBe('up')
  })

  it('marks a service degraded when backend returns non-200', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce(new Response('Internal Server Error', { status: 500 }))
      .mockResolvedValueOnce(new Response(JSON.stringify([]), {
        status: 200, headers: { 'content-type': 'application/json' },
      }))
    )
    const { getHealthResponse } = await import('@/lib/health')
    const result = await getHealthResponse()
    expect(result.services.claims.status).toBe('degraded')
  })

  it('marks a service degraded when latency >= 1000ms', async () => {
    let nowCalls = 0
    vi.spyOn(Date, 'now').mockImplementation(() => {
      // Simulate 1500ms latency for claims (1000 -> 2500)
      // and fast response for tasks (2500 -> 2600)
      if (nowCalls === 0) {
        nowCalls++
        return 1000
      }
      if (nowCalls === 1) {
        nowCalls++
        return 2500
      }
      if (nowCalls === 2) {
        nowCalls++
        return 2500
      }
      nowCalls++
      return 2600
    })

    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify([
        { claimId: 'C1', status: 'Approved', lastUpdated: '2026-01-01' },
      ]), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      }))
      .mockResolvedValueOnce(new Response(JSON.stringify([]), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      }))
    )

    const { getHealthResponse } = await import('@/lib/health')
    const result = await getHealthResponse()

    expect(result.services.claims.status).toBe('degraded')
    expect(result.services.claims.latencyMs).toBe(1500)
    expect(result.services.tasks.status).toBe('up')
  })

  it('caps recentClaims at 5 even when backend returns more', async () => {
    const claims = Array.from({ length: 10 }, (_, i) => ({
      claimId: String(i), status: 'Approved', lastUpdated: '',
    }))
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify(claims), {
        status: 200, headers: { 'content-type': 'application/json' },
      }))
      .mockResolvedValueOnce(new Response(JSON.stringify([]), {
        status: 200, headers: { 'content-type': 'application/json' },
      }))
    )
    const { getHealthResponse } = await import('@/lib/health')
    const result = await getHealthResponse()
    expect(result.services.claims.recentClaims).toHaveLength(5)
  })

  it('includes a generatedAt ISO string in the response', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify([]), {
        status: 200, headers: { 'content-type': 'application/json' },
      }))
      .mockResolvedValueOnce(new Response(JSON.stringify([]), {
        status: 200, headers: { 'content-type': 'application/json' },
      }))
    )
    const { getHealthResponse } = await import('@/lib/health')
    const result = await getHealthResponse()
    expect(result.generatedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/)
  })
})

describe('GET /api/health route', () => {
  it('returns 200 with Cache-Control header', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify([]), {
        status: 200, headers: { 'content-type': 'application/json' },
      }))
      .mockResolvedValueOnce(new Response(JSON.stringify([]), {
        status: 200, headers: { 'content-type': 'application/json' },
      }))
    )
    const { GET } = await import('@/app/api/health/route')
    const response = await GET()
    expect(response.status).toBe(200)
    expect(response.headers.get('cache-control')).toBe('s-maxage=10, stale-while-revalidate=20')
  })

  it('returns valid HealthResponse JSON', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify([
        { claimId: 'x', status: 'Submitted', lastUpdated: '' },
      ]), { status: 200, headers: { 'content-type': 'application/json' } }))
      .mockResolvedValueOnce(new Response(JSON.stringify([]), {
        status: 200, headers: { 'content-type': 'application/json' },
      }))
    )
    const { GET } = await import('@/app/api/health/route')
    const response = await GET()
    const body = await response.json()
    expect(body).toHaveProperty('services.claims.status')
    expect(body).toHaveProperty('services.tasks.status')
    expect(body).toHaveProperty('generatedAt')
  })
})
